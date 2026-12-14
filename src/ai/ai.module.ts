import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { TokenService } from '../infrastructure/security/token.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'eduflow-dev-secret-change-me',
      signOptions: { expiresIn: (process.env.JWT_EXPIRES_IN || '24h') as unknown as number },
    }),
  ],
  providers: [AiService, TokenService],
  controllers: [AiController],
})
export class AiModule {}