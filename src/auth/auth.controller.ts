import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  UnauthorizedException,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() createUserDto: any) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  async login(@Body() loginDto: any) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.authService.login(user);
  }

  @Post('magic-link/request')
  async requestMagicLink(@Body() body: { email: string }) {
    if (!body.email) {
      throw new UnauthorizedException('Email is required');
    }
    return this.authService.generateMagicLink(body.email);
  }

  @Get('magic-link/verify')
  async verifyMagicLink(@Query('token') token: string) {
    if (!token) {
      throw new UnauthorizedException('Token is required');
    }
    return this.authService.loginWithMagicLink(token);
  }

  @Post('otp/request')
  async requestOtpLogin(@Body() body: { email: string }) {
    if (!body.email) {
      throw new UnauthorizedException('Email is required');
    }
    return this.authService.generateOtpLogin(body.email);
  }

  @Post('otp/verify')
  async verifyOtpLogin(@Body() body: { email: string; code: string }) {
    if (!body.email || !body.code) {
      throw new UnauthorizedException('Email and OTP code are required');
    }
    return this.authService.verifyOtpLogin(body.email, body.code);
  }

  // --- WebAuthn Passkeys ---

  @Post('passkey/register/options')
  async generatePasskeyRegistrationOptions(@Body() body: { email: string }) {
    if (!body.email) {
      throw new UnauthorizedException('Email is required');
    }
    return this.authService.generatePasskeyRegistrationOptions(body.email);
  }

  @Post('passkey/register/verify')
  async verifyPasskeyRegistration(
    @Body() body: { email: string; response: any },
  ) {
    if (!body.email || !body.response) {
      throw new UnauthorizedException('Email and response are required');
    }
    return this.authService.verifyPasskeyRegistration(
      body.email,
      body.response,
    );
  }

  @Post('passkey/login/options')
  async generatePasskeyAuthenticationOptions(@Body() body: { email: string }) {
    if (!body.email) {
      throw new UnauthorizedException('Email is required');
    }
    return this.authService.generatePasskeyAuthenticationOptions(body.email);
  }

  @Post('passkey/login/verify')
  async verifyPasskeyAuthentication(
    @Body() body: { email: string; response: any },
  ) {
    if (!body.email || !body.response) {
      throw new UnauthorizedException('Email and response are required');
    }
    return this.authService.verifyPasskeyAuthentication(
      body.email,
      body.response,
    );
  }

  // --- Refresh & Logout ---

  @Post('refresh')
  async refresh(@Body() body: { refresh_token: string }) {
    if (!body.refresh_token) {
      throw new UnauthorizedException('Refresh token is required');
    }
    return this.authService.refresh(body.refresh_token);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout(@Body() body: { refresh_token: string }) {
    if (!body.refresh_token) {
      throw new UnauthorizedException('Refresh token is required');
    }
    return this.authService.logout(body.refresh_token);
  }

  // --- Password Reset ---

  @Post('password-reset/request')
  async requestPasswordReset(@Body() body: { email: string }) {
    if (!body.email) {
      throw new UnauthorizedException('Email is required');
    }
    return this.authService.requestPasswordReset(body.email);
  }

  @Post('password-reset/verify')
  async verifyPasswordReset(
    @Body() body: { email: string; code: string; newPassword: string },
  ) {
    if (!body.email || !body.code || !body.newPassword) {
      throw new UnauthorizedException(
        'Email, OTP code, and new password are required',
      );
    }
    return this.authService.verifyPasswordReset(
      body.email,
      body.code,
      body.newPassword,
    );
  }

  // --- Profile ---
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getProfile(@Request() req) {
    // req.user is populated by JwtStrategy containing { email, sub, roleId }
    return this.authService.getProfile(req.user.sub);
  }
}
