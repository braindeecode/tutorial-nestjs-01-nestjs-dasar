import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';
import { ZodValidationFilter } from './zod-validation/zod-validation.filter';
import { TransformInterceptor } from './transform/transform.interceptor';
import { LoggingInterceptor } from './logging/logging.interceptor';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser('Screet Key'));

  // app.useGlobalGuards(new RolesGuard());

  app.useGlobalFilters(new ZodValidationFilter());

  app.useGlobalInterceptors(
    new TransformInterceptor(),
    new LoggingInterceptor(),
  );

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT');

  // await app.listen(process.env.PORT ?? 3000);
  await app.listen(port ?? 3000);
  console.log(port ?? 3000);
}
void bootstrap();
