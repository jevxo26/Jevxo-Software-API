import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';

import { UserPasskey } from './user-passkey.entity';
import { UserProfile } from './user-profile.entity';
import { UserNotificationSetting } from './user-notification-setting.entity';
import { UserSecurity } from './user-security.entity';
import { UserSession } from './user-session.entity';
import { UserOTP } from './user-otp.entity';
import { UserDevice } from './user-device.entity';
import { UserLoginHistory } from './user-login-history.entity';
import { UserRole } from '../../roles/entities/user-role.entity';
import { Client } from '../../client/entities/client.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 255, select: false })
  password: string;

  @Column({ type: 'int', default: 2 })
  roleId: number;

  @Column({ type: 'varchar', length: 50, default: 'ACTIVE' })
  status: string;

  @OneToOne(() => UserProfile, (profile) => profile.user)
  profile: UserProfile;

  @OneToOne(() => UserSecurity, (security) => security.user)
  security: UserSecurity;

  @OneToOne(() => UserNotificationSetting, (settings) => settings.user)
  notificationSetting: UserNotificationSetting;

  @OneToMany(() => UserSession, (session) => session.user)
  sessions: UserSession[];

  @OneToMany(() => UserOTP, (otp) => otp.user)
  otps: UserOTP[];

  @OneToMany(() => UserDevice, (device) => device.user)
  devices: UserDevice[];

  @OneToMany(() => UserLoginHistory, (history) => history.user)
  loginHistories: UserLoginHistory[];

  @OneToMany(() => UserPasskey, (passkey) => passkey.user)
  passkeys: UserPasskey[];

  @OneToMany(() => UserRole, (userRole) => userRole.user)
  userRoles: UserRole[];

  @OneToMany(() => Client, (client) => client.user)
  clients: Client[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
