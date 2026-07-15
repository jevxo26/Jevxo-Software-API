import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubscripsionService } from './subscripsion.service';
import { SubscripsionController } from './subscripsion.controller';
import { PlanController } from './plan.controller';
import { PlanService } from './plan.service';
import { PromoCodeController } from './promo-code.controller';
import { PromoCodeService } from './promo-code.service';
import { CouponController } from './coupon.controller';
import { CouponService } from './coupon.service';
import { Plan } from './entities/plan.entity';
import { PlanFeature } from './entities/plan-feature.entity';
import { Subscription } from './entities/subscription.entity';
import { SubscriptionHistory } from './entities/subscription-history.entity';
import { SubscriptionRenewal } from './entities/subscription-renewal.entity';
import { Coupon } from './entities/coupon.entity';
import { PromoCode } from './entities/promo-code.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Plan,
      PlanFeature,
      Subscription,
      SubscriptionHistory,
      SubscriptionRenewal,
      Coupon,
      PromoCode,
    ]),
  ],
  controllers: [
    SubscripsionController,
    PlanController,
    PromoCodeController,
    CouponController,
  ],
  providers: [
    SubscripsionService,
    PlanService,
    PromoCodeService,
    CouponService,
  ],
})
export class SubscripsionModule {}
