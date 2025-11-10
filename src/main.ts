import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { TrimPipe } from './common/pipes/trim-string.pipe';
import { RespInterceptor } from './common/interceptors/resp.interceptor';
import { ErrFilter } from './common/filter/err.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.enableCors(); // enable CORS when in production
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new TrimPipe(), new ValidationPipe());
  app.useGlobalInterceptors(new RespInterceptor());
  app.useGlobalFilters(new ErrFilter());
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
