import {
  Injectable,
  OnApplicationBootstrap,
  OnModuleInit,
} from '@nestjs/common';

@Injectable()
export class AppService implements OnModuleInit, OnApplicationBootstrap {
  onModuleInit() {
    console.log('1. AppService (module) has been initialized');
  }
  onApplicationBootstrap() {
    console.log('2. Aplikasi telah di bootstrap sepenuhnya');
  }
  getHello(): string {
    return 'Hello World!';
  }
}
