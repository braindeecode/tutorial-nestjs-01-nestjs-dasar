import { Controller, Get, Query } from '@nestjs/common';
import { NotificationService } from './notification.service';

@Controller('notification')
export class NotificationController {
  constructor(private notificationService: NotificationService) {}
  @Get('send')
  sendNotification(
    @Query('message') message: string,
    @Query('type') type: 'email' | 'sms',
  ) {
    return this.notificationService.sendNotification(message, type);
  }
}
