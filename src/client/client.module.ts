import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientService } from './client.service';
import { ClientController } from './client.controller';
import { Client } from './entities/client.entity';
import { ClientProfile } from './entities/client-profile.entity';
import { ClientAddress } from './entities/client-address.entity';
import { ClientSubscription } from './entities/client-subscription.entity';
import { ClientWebsite } from './entities/client-website.entity';
import { ClientBilling } from './entities/client-billing.entity';
import { ClientSupport } from './entities/client-support.entity';
import { ClientActivity } from './entities/client-activity.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Client,
      ClientProfile,
      ClientAddress,
      ClientSubscription,
      ClientWebsite,
      ClientBilling,
      ClientSupport,
      ClientActivity,
    ]),
  ],
  controllers: [ClientController],
  providers: [ClientService],
  exports: [ClientService],
})
export class ClientModule {}
