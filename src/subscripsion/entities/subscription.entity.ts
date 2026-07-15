import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Client } from '../../client/entities/client.entity';
import { Plan } from './plan.entity';
import { Coupon } from './coupon.entity';
import { PromoCode } from './promo-code.entity';
import { SubscriptionHistory } from './subscription-history.entity';
import { SubscriptionRenewal } from './subscription-renewal.entity';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  clientId: string;

  @ManyToOne(() => Client, (client) => client.subscriptions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'clientId' })
  client: Client;

  @Column()
  planId: string;

  @ManyToOne(() => Plan, (plan) => plan.subscriptions)
  @JoinColumn({ name: 'planId' })
  plan: Plan;

  @Column({ nullable: true })
  couponId: string;

  @ManyToOne(() => Coupon, (coupon) => coupon.subscriptions, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'couponId' })
  coupon: Coupon;

  @Column({ nullable: true })
  promoCodeId: string;

  @ManyToOne(() => PromoCode, (promoCode) => promoCode.subscriptions, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'promoCodeId' })
  promoCode: PromoCode;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @Column({ type: 'boolean', default: false })
  autoRenew: boolean;

  @Column({ type: 'varchar', length: 50, default: 'ACTIVE' })
  status: string;

  @OneToMany(() => SubscriptionHistory, (history) => history.subscription, {
    cascade: true,
  })
  histories: SubscriptionHistory[];

  @OneToMany(() => SubscriptionRenewal, (renewal) => renewal.subscription, {
    cascade: true,
  })
  renewals: SubscriptionRenewal[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
