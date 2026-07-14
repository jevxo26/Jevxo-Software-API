import { Injectable, Logger } from '@nestjs/common';
import { SmsService } from './sms.service';
import { EmailService } from './email.service';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly smsService: SmsService,
    private readonly emailService: EmailService,
  ) {}

  async sendEmail(to: string, subject: string, body: string): Promise<void> {
    await this.emailService.sendEmail(to, subject, body);
  }

  async sendSms(to: string, message: string): Promise<void> {
    await this.smsService.sendMessage(to, message);
  }
}
