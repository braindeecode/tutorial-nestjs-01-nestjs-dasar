import { DynamicModule, Module } from '@nestjs/common';
import { ValidationService } from './validation.service';

@Module({
  providers: [ValidationService],
})
export class ValidationModule {
  static forRoot(options: { isGlobal: boolean }): DynamicModule {
    return {
      module: ValidationModule,
      global: options.isGlobal,
    };
  }
}
