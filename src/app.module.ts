import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BooksModule } from './books/books.module';
import { LoggerMiddleware } from './logger/logger.middleware';
import { AdminController } from './admin/admin.controller';
import { AuthMiddleware } from './auth/auth.middleware';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { ValidationModule } from './validation/validation.module';
import { CustomConfigService } from './custom-config/custom-config.service';
import { NotificationService } from './notification/notification.service';
import { EmailService } from './email/email.service';
import { SmsService } from './sms/sms.service';
import { NotificationController } from './notification/notification.controller';

// const customConfigService = new CustomConfigService();

export const configObject = {
  apiURL: 'https://api.example.com',
};

@Module({
  imports: [
    BooksModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    ValidationModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController, AdminController, NotificationController],
  providers: [
    AppService,
    // {
    //   provide: CustomConfigService,
    //   useValue: customConfigService,
    // },
    CustomConfigService,
    {
      provide: 'CONFIG_OPTION',
      useValue: configObject,
    },
    NotificationService,
    EmailService,
    SmsService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes({
      path: '*',
      method: RequestMethod.ALL,
    });

    consumer.apply(AuthMiddleware).forRoutes({
      path: 'profile',
      method: RequestMethod.ALL,
    });

    consumer.apply(AuthMiddleware).forRoutes({
      path: 'admin',
      method: RequestMethod.ALL,
    });
  }
}
