import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { EnvService } from './config/env.service.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { configureApp } from './config/setup/configure-app.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const env = app.get(EnvService);

  configureApp(app);

  app.enableShutdownHooks();

  const swaggerDocument = new DocumentBuilder()
    .setTitle('Transport Sharing')
    .setDescription('The transport sharing API')
    .setVersion('1.0')
    .build();

  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerDocument);
  SwaggerModule.setup('docs', app, documentFactory);

  await app.listen(env.port);
}
await bootstrap();
