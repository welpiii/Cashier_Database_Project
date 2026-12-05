import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Allow the static frontend (served from any origin during development)
  // to call this API.
  app.enableCors();

  // Swagger API docs, served at http://localhost:3000/api
  const config = new DocumentBuilder()
    .setTitle('Cashier API')
    .setDescription('Dokumentasi API kasir (produk, kategori, transaksi)')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
