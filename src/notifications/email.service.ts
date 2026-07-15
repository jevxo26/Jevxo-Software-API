import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    const host =
      this.configService.get<string>('SMTP_HOST') || 'smtp.gmail.com';
    const port = this.configService.get<number>('SMTP_PORT') || 587;
    const secure = this.configService.get<boolean>('SMTP_SECURE') || false;
    const user =
      this.configService.get<string>('SMTP_USER') || 'info@jevxo.com';
    const pass = this.configService.get<string>('SMTP_PASS');

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: secure === true || String(secure) === 'true',
      auth: {
        user,
        pass,
      },
    });
  }

  async sendEmail(to: string, subject: string, body: string): Promise<boolean> {
    try {
      const from =
        this.configService.get<string>('SMTP_USER') || 'info@jevxo.com';
      const info = await this.transporter.sendMail({
        from: `"Jevxo" <${from}>`,
        to,
        subject,
        html: body,
      });
      this.logger.log(
        `Email sent to ${to} successfully. Message ID: ${info.messageId}`,
      );
      return true;
    } catch (error) {
      this.logger.error(`Error sending email to ${to}: ${error.message}`);
      return false;
    }
  }
}
