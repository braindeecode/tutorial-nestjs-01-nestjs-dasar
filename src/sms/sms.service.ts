import { Injectable } from '@nestjs/common';

@Injectable()
export class SmsService {
  sendSms(message: string) {
    return `SMS sent: ${message}`;
  }
}
