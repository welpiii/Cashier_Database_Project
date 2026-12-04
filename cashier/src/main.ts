import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Allow the static frontend (served from any origin during development)
  // to call this API.
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
