import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ClientProfile } from './client-profile.entity';
import { ClientBilling } from './client-billing.entity';
import { ClientAddress } from './client-address.entity';
import { ClientSubscription } from './client-subscription.entity';
import { ClientWebsite } from './client-website.entity';
import { ClientSupport } from './client-support.entity';
import { ClientActivity } from './client-activity.entity';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.clients, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'varchar', length: 255 })
  companyName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  contactPerson: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 50, default: 'ACTIVE' })
  status: string;

  @OneToOne(() => ClientProfile, (profile) => profile.client, { cascade: true })
  profile: ClientProfile;

  @OneToOne(() => ClientBilling, (billing) => billing.client, { cascade: true })
  billing: ClientBilling;

  @OneToMany(() => ClientAddress, (address) => address.client, {
    cascade: true,
  })
  addresses: ClientAddress[];

  @OneToMany(() => ClientSubscription, (subscription) => subscription.client, {
    cascade: true,
  })
  subscriptions: ClientSubscription[];

  @OneToMany(() => ClientWebsite, (website) => website.client, {
    cascade: true,
  })
  websites: ClientWebsite[];

  @OneToMany(() => ClientSupport, (support) => support.client, {
    cascade: true,
  })
  supports: ClientSupport[];

  @OneToMany(() => ClientActivity, (activity) => activity.client, {
    cascade: true,
  })
  activities: ClientActivity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
