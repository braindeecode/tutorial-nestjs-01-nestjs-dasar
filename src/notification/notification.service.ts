import { Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { EmailService } from 'src/email/email.service';
import { SmsService } from 'src/sms/sms.service';

@Injectable()
export class NotificationService {
  constructor(private moduleRef: ModuleRef) {}

  sendNotification(message: string, type: 'email' | 'sms') {
    if (type === 'email') {
      const emailService = this.moduleRef.get(EmailService);
      return emailService.sendEmail(message);
    } else {
      const smsService = this.moduleRef.get(SmsService);
      return smsService.sendSms(message);
    }
  }
}
