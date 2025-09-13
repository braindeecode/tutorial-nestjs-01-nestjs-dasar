import { Inject, Injectable } from '@nestjs/common';
import { configObject } from 'src/app.module';

@Injectable()
export class CustomConfigService {
  constructor(
    @Inject('CONFIG_OPTION') private readonly config: typeof configObject,
  ) {}

  getApiURL() {
    return this.config.apiURL;
  }
}
