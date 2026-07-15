import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UserOTP } from './entities/user-otp.entity';
import { UserPasskey } from './entities/user-passkey.entity';
import { UserSecurity } from './entities/user-security.entity';
import { UserSession } from './entities/user-session.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserOTP)
    private readonly otpRepository: Repository<UserOTP>,
    @InjectRepository(UserPasskey)
    private readonly passkeyRepository: Repository<UserPasskey>,
    @InjectRepository(UserSecurity)
    private readonly securityRepository: Repository<UserSecurity>,
    @InjectRepository(UserSession)
    private readonly sessionRepository: Repository<UserSession>,
  ) {}

  async create(createUserDto: Partial<User>): Promise<User> {
    const user = this.userRepository.create(createUserDto);
    const savedUser = await this.userRepository.save(user);

    // Create a default security record for the user so it can store the challenge
    const security = this.securityRepository.create({ userId: savedUser.id });
    await this.securityRepository.save(security);

    return savedUser;
  }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
      relations: {
        profile: true,
        security: true,
        notificationSetting: true,
        sessions: true,
        otps: true,
        devices: true,
        loginHistories: true,
        passkeys: true,
      },
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: {
        profile: true,
        security: true,
        notificationSetting: true,
        sessions: true,
        otps: true,
        devices: true,
        loginHistories: true,
        passkeys: true,
      },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { email },
      relations: { security: true, passkeys: true },
    });
  }

  async findByEmailWithPassword(email: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        name: true,
        status: true,
        roleId: true,
      },
    });
  }

  async update(id: string, updateUserDto: any): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, updateUserDto);
    return await this.userRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.softRemove(user);
  }

  // --- OTP Methods ---
  async createOtp(
    userId: string,
    code: string,
    type: string,
    expiresInMinutes: number = 15,
  ): Promise<UserOTP> {
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + expiresInMinutes);

    const otp = this.otpRepository.create({
      userId,
      code,
      type,
      expiresAt,
    });
    return await this.otpRepository.save(otp);
  }

  async findOtpByCode(code: string, type: string): Promise<UserOTP | null> {
    return await this.otpRepository.findOne({
      where: { code, type },
      relations: { user: true },
    });
  }

  async deleteOtp(otpId: string): Promise<void> {
    await this.otpRepository.delete(otpId);
  }

  // --- Passkey / Security Methods ---
  async setCurrentChallenge(userId: string, challenge: string): Promise<void> {
    let security = await this.securityRepository.findOne({ where: { userId } });
    if (!security) {
      security = this.securityRepository.create({ userId });
    }
    security.currentChallenge = challenge;
    await this.securityRepository.save(security);
  }

  async savePasskey(userId: string, passkeyData: any): Promise<UserPasskey> {
    const passkey = this.passkeyRepository.create({
      userId,
      credentialId: passkeyData.credentialId,
      publicKey: passkeyData.publicKey,
      counter: passkeyData.counter,
      transports: passkeyData.transports,
    });
    return await this.passkeyRepository.save(passkey);
  }

  async updatePasskeyCounter(id: string, counter: number): Promise<void> {
    await this.passkeyRepository.update(id, { counter });
  }

  // --- Session Methods ---
  async createSession(
    userId: string,
    refreshToken: string,
    expiresInDays: number = 7,
  ): Promise<UserSession> {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);

    const session = this.sessionRepository.create({
      userId,
      refreshToken,
      expiresAt,
    });
    return await this.sessionRepository.save(session);
  }

  async findSessionByToken(refreshToken: string): Promise<UserSession | null> {
    return await this.sessionRepository.findOne({
      where: { refreshToken },
      relations: { user: true },
    });
  }

  async deleteSession(sessionId: string): Promise<void> {
    await this.sessionRepository.delete(sessionId);
  }

  async deleteAllSessions(userId: string): Promise<void> {
    await this.sessionRepository.delete({ userId });
  }
}
