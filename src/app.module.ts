import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './auth/auth.module';
import { NotificationsModule } from './notifications/notifications.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
// import { AdminModule } from './admin/admin.module';
// import { CrmModule } from './crm/crm.module';
// import { HrModule } from './hr/hr.module';
// import { PartnerModule } from './partner/partner.module';
// import { SalesModule } from './sales/sales.module';
// import { ClientModule } from './client/client.module';
import { ClientModule } from './client/client.module';
import { WebsiteModule } from './website/website.module';
import { SubscripsionModule } from './subscripsion/subscripsion.module';
// import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        autoLoadEntities: true,
        synchronize: true, // auto-sync schema for development
        ssl: {
          rejectUnauthorized: false, // required for Neon DB
        },
        extra: {
          family: 4,
        },
      }),
    }),
    NotificationsModule,
    UsersModule,
    AuthModule,
    RolesModule,
    ClientModule,
    WebsiteModule,
    SubscripsionModule,
    // RedisModule,
    // BillingModule,
    // AdminModule,
    // CrmModule,
    // HrModule,
    // PartnerModule,
    // SalesModule,
    // ClientModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
