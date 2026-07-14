import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { UserProfile } from './entities/user-profile.entity';
import { UserSession } from './entities/user-session.entity';
import { UserOTP } from './entities/user-otp.entity';
import { UserDevice } from './entities/user-device.entity';
import { UserLoginHistory } from './entities/user-login-history.entity';
import { UserSecurity } from './entities/user-security.entity';
import { UserNotificationSetting } from './entities/user-notification-setting.entity';
import { UserPasskey } from './entities/user-passkey.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      UserProfile,
      UserSession,
      UserOTP,
      UserDevice,
      UserLoginHistory,
      UserSecurity,
      UserNotificationSetting,
      UserPasskey,
    ]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService, TypeOrmModule],
})
export class UsersModule {}
