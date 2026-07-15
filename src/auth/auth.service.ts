import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { NotificationsService } from '../notifications/notifications.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from '@simplewebauthn/server';

const rpName = 'JEVXO API';
const rpID = 'localhost'; // Should be your production domain in a real app
const origin = `http://${rpID}:3000`; // Frontend origin

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async register(createUserDto: any) {
    const existingUser = await this.usersService.findByEmail(
      createUserDto.email,
    );
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    const user = await this.usersService.create({
      ...createUserDto,
      password: hashedPassword,
    });

    const { password, ...result } = user;
    return result;
  }

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmailWithPassword(email);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, roleId: user.roleId };
    const access_token = this.jwtService.sign(payload);

    // Generate a secure refresh token
    const refresh_token = crypto.randomBytes(40).toString('hex');

    // Save to UserSession table (expires in 7 days by default)
    await this.usersService.createSession(user.id, refresh_token, 7);

    return {
      access_token,
      refresh_token,
    };
  }

  // --- Magic Link Auth ---
  async generateMagicLink(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid email address');
    }

    const token = crypto.randomBytes(32).toString('hex');
    await this.usersService.createOtp(user.id, token, 'MAGIC_LINK', 15);

    const magicLinkUrl = `http://localhost:3000/auth/magic-link/verify?token=${token}`;

    // Simulate sending email
    await this.notificationsService.sendEmail(
      email,
      'Your Magic Login Link',
      `Click here to login: ${magicLinkUrl}`,
    );

    return { message: 'Magic link has been sent to your email' };
  }

  async loginWithMagicLink(token: string) {
    const otp = await this.usersService.findOtpByCode(token, 'MAGIC_LINK');
    if (!otp || new Date() > new Date(otp.expiresAt)) {
      if (otp) await this.usersService.deleteOtp(otp.id);
      throw new UnauthorizedException('Invalid or expired magic link');
    }
    const user = otp.user;
    await this.usersService.deleteOtp(otp.id);
    return this.login(user);
  }

  // --- OTP / Passkey Auth ---
  async generateOtpLogin(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid email address');
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await this.usersService.createOtp(user.id, code, 'LOGIN_OTP', 10);

    // Send to Email
    await this.notificationsService.sendEmail(
      user.email,
      'Your Login OTP',
      `Your verification code is: ${code}`,
    );

    // Send to SMS if user has a phone number
    if (user.phone) {
      await this.notificationsService.sendSms(
        user.phone,
        `Your verification code is: ${code}`,
      );
    }

    return { message: 'OTP has been sent to your email/phone' };
  }

  async verifyOtpLogin(email: string, code: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid email or OTP');
    const otp = await this.usersService.findOtpByCode(code, 'LOGIN_OTP');
    if (
      !otp ||
      otp.userId !== user.id ||
      new Date() > new Date(otp.expiresAt)
    ) {
      if (otp) await this.usersService.deleteOtp(otp.id);
      throw new UnauthorizedException('Invalid or expired OTP');
    }
    await this.usersService.deleteOtp(otp.id);
    return this.login(user);
  }

  // --- WebAuthn Passkeys ---
  async generatePasskeyRegistrationOptions(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('User not found');

    const options = await generateRegistrationOptions({
      rpName,
      rpID,
      userName: user.email,
      attestationType: 'none',
      excludeCredentials:
        user.passkeys?.map((pk) => ({
          id: pk.credentialId,
          transports: JSON.parse(pk.transports || '[]'),
        })) || [],
    });

    await this.usersService.setCurrentChallenge(user.id, options.challenge);
    return options;
  }

  async verifyPasskeyRegistration(email: string, response: any) {
    const user = await this.usersService.findByEmail(email);
    if (!user || !user.security?.currentChallenge) {
      throw new UnauthorizedException('Invalid registration session');
    }

    try {
      const verification = await verifyRegistrationResponse({
        response,
        expectedChallenge: user.security.currentChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
      });

      if (verification.verified && verification.registrationInfo) {
        const { credential } = verification.registrationInfo;

        await this.usersService.savePasskey(user.id, {
          credentialId: credential.id,
          publicKey: credential.publicKey, // simplewebauthn returns Uint8Array which TypeORM bytea accepts
          counter: credential.counter,
          transports: JSON.stringify(response.response.transports || []),
        });

        await this.usersService.setCurrentChallenge(user.id, ''); // clear challenge
        return { verified: true };
      }
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(error.message);
    }
    return { verified: false };
  }

  async generatePasskeyAuthenticationOptions(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user || !user.passkeys || user.passkeys.length === 0) {
      throw new UnauthorizedException('No passkeys found for user');
    }

    const options = await generateAuthenticationOptions({
      rpID,
      allowCredentials: user.passkeys.map((pk) => ({
        id: pk.credentialId,
        transports: JSON.parse(pk.transports || '[]'),
      })),
    });

    await this.usersService.setCurrentChallenge(user.id, options.challenge);
    return options;
  }

  async verifyPasskeyAuthentication(email: string, response: any) {
    const user = await this.usersService.findByEmail(email);
    if (!user || !user.security?.currentChallenge) {
      throw new UnauthorizedException('Invalid authentication session');
    }

    const passkey = user.passkeys?.find(
      (pk) => pk.credentialId === response.id,
    );
    if (!passkey) {
      throw new UnauthorizedException('Passkey not recognized');
    }

    try {
      const verification = await verifyAuthenticationResponse({
        response,
        expectedChallenge: user.security.currentChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
        credential: {
          id: passkey.credentialId,
          publicKey: passkey.publicKey,
          counter: passkey.counter,
          transports: JSON.parse(passkey.transports || '[]'),
        } as any,
      });

      if (verification.verified) {
        await this.usersService.updatePasskeyCounter(
          passkey.id,
          verification.authenticationInfo.newCounter,
        );
        await this.usersService.setCurrentChallenge(user.id, '');
        return this.login(user);
      }
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(error.message);
    }
    return { verified: false };
  }

  // --- Refresh & Logout ---
  async refresh(refreshToken: string) {
    if (!refreshToken)
      throw new UnauthorizedException('Refresh token is required');

    const session = await this.usersService.findSessionByToken(refreshToken);
    if (!session || new Date() > new Date(session.expiresAt)) {
      if (session) await this.usersService.deleteSession(session.id);
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    // Delete old session
    await this.usersService.deleteSession(session.id);

    // Issue new tokens
    return this.login(session.user);
  }

  async logout(refreshToken: string) {
    if (refreshToken) {
      const session = await this.usersService.findSessionByToken(refreshToken);
      if (session) {
        await this.usersService.deleteSession(session.id);
      }
    }
    return { message: 'Logged out successfully' };
  }

  // --- Password Reset ---
  async requestPasswordReset(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      // Don't leak that the user doesn't exist
      return {
        message: 'If that email exists, a password reset link has been sent.',
      };
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await this.usersService.createOtp(user.id, code, 'PASSWORD_RESET', 15);

    await this.notificationsService.sendEmail(
      user.email,
      'Password Reset Request',
      `Your password reset code is: ${code}`,
    );

    if (user.phone) {
      await this.notificationsService.sendSms(
        user.phone,
        `Your password reset code is: ${code}`,
      );
    }

    return {
      message: 'If that email exists, a password reset link has been sent.',
    };
  }

  async verifyPasswordReset(email: string, code: string, newPassword: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid email or code');

    const otp = await this.usersService.findOtpByCode(code, 'PASSWORD_RESET');
    if (
      !otp ||
      otp.userId !== user.id ||
      new Date() > new Date(otp.expiresAt)
    ) {
      if (otp) await this.usersService.deleteOtp(otp.id);
      throw new UnauthorizedException('Invalid or expired code');
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await this.usersService.update(user.id, { password: hashedPassword });
    await this.usersService.deleteOtp(otp.id);

    // Optional: Delete all active sessions to force re-login on all devices
    await this.usersService.deleteAllSessions(user.id);

    return { message: 'Password has been successfully reset' };
  }

  // --- Profile ---
  async getProfile(userId: string) {
    const user = await this.usersService.findOne(userId);
    if (!user) throw new UnauthorizedException('User not found');
    const { password, ...result } = user;
    return result;
  }
}
