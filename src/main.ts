import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { DomainExceptionFilter } from './common/filters/domain-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const corsOrigin = process.env.CORS_ORIGIN || '*';
  app.enableCors({ origin: corsOrigin === '*' ? true : corsOrigin });

  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: false }),
  );
  app.useGlobalFilters(new DomainExceptionFilter());

  const port = Number(process.env.PORT) || 4001;
  await app.listen(port);
  Logger.log(`Clé Grok trouvée : ${process.env.GROQ_API_KEY ? 'OUI ✅' : 'NON ❌'}`, 'Bootstrap');
  Logger.log(`EduFlow backend running on http://localhost:${port}/api`, 'Bootstrap');
}

bootstrap();