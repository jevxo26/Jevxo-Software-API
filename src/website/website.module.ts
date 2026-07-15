import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WebsiteService } from './website.service';
import { WebsiteController } from './website.controller';
import { Website } from './entities/website.entity';
import { WebsiteHosting } from './entities/website-hosting.entity';
import { WebsiteDomain } from './entities/website-domain.entity';
import { WebsiteSSL } from './entities/website-ssl.entity';
import { WebsiteAnalytics } from './entities/website-analytics.entity';
import { WebsiteBackup } from './entities/website-backup.entity';
import { WebsitePerformance } from './entities/website-performance.entity';
import { WebsiteActivity } from './entities/website-activity.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Website,
      WebsiteHosting,
      WebsiteDomain,
      WebsiteSSL,
      WebsiteAnalytics,
      WebsiteBackup,
      WebsitePerformance,
      WebsiteActivity,
    ]),
  ],
  controllers: [WebsiteController],
  providers: [WebsiteService],
  exports: [WebsiteService],
})
export class WebsiteModule {}
