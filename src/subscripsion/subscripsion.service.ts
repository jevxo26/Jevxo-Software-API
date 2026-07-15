import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSubscripsionDto } from './dto/create-subscripsion.dto';
import { UpdateSubscripsionDto } from './dto/update-subscripsion.dto';
import { Subscription } from './entities/subscription.entity';
import { Plan } from './entities/plan.entity';
import { Coupon } from './entities/coupon.entity';
import { PromoCode } from './entities/promo-code.entity';
import { SubscriptionRenewal } from './entities/subscription-renewal.entity';
import { SubscriptionHistory } from './entities/subscription-history.entity';

@Injectable()
export class SubscripsionService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>,
    @InjectRepository(Plan)
    private readonly planRepository: Repository<Plan>,
    @InjectRepository(Coupon)
    private readonly couponRepository: Repository<Coupon>,
    @InjectRepository(PromoCode)
    private readonly promoCodeRepository: Repository<PromoCode>,
    @InjectRepository(SubscriptionRenewal)
    private readonly renewalRepository: Repository<SubscriptionRenewal>,
    @InjectRepository(SubscriptionHistory)
    private readonly historyRepository: Repository<SubscriptionHistory>,
  ) {}

  async create(createDto: CreateSubscripsionDto) {
    const newSubscription = this.subscriptionRepository.create(createDto);
    return await this.subscriptionRepository.save(newSubscription);
  }

  async findAll() {
    return await this.subscriptionRepository.find({
      relations: {
        client: true,
        plan: true,
        coupon: true,
        promoCode: true,
        histories: true,
        renewals: true,
      },
    });
  }

  async findOne(id: string) {
    const subscription = await this.subscriptionRepository.findOne({
      where: { id },
      relations: {
        client: true,
        plan: true,
        coupon: true,
        promoCode: true,
        histories: true,
        renewals: true,
      },
    });

    if (!subscription) {
      throw new NotFoundException(`Subscription with ID ${id} not found`);
    }

    return subscription;
  }

  async update(id: string, updateDto: UpdateSubscripsionDto) {
    const subscription = await this.subscriptionRepository.preload({
      id: id,
      ...updateDto,
    });

    if (!subscription) {
      throw new NotFoundException(`Subscription with ID ${id} not found`);
    }

    return await this.subscriptionRepository.save(subscription);
  }

  async remove(id: string) {
    const subscription = await this.findOne(id);
    return await this.subscriptionRepository.remove(subscription);
  }

  async toggleAutoRenew(id: string, autoRenew: boolean) {
    const subscription = await this.findOne(id);
    subscription.autoRenew = autoRenew;
    return await this.subscriptionRepository.save(subscription);
  }

  async processRenewal(id: string) {
    const subscription = await this.findOne(id);
    
    if (!subscription.autoRenew) {
      throw new Error('Auto-renew is not enabled for this subscription');
    }

    const plan = subscription.plan;
    const renewalAmount = plan ? plan.price : 0;
    
    // Extend end date by plan duration (assuming duration is in months)
    const newEndDate = new Date(subscription.endDate);
    newEndDate.setMonth(newEndDate.getMonth() + (plan?.duration || 1));

    subscription.endDate = newEndDate;
    await this.subscriptionRepository.save(subscription);

    const renewal = this.renewalRepository.create({
      subscriptionId: subscription.id,
      renewalDate: new Date(),
      amount: renewalAmount,
      status: 'COMPLETED',
    });

    return await this.renewalRepository.save(renewal);
  }
}
