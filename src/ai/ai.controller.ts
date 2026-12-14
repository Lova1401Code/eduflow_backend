import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ThrottlerGuard, Throttle } from '@nestjs/throttler';
import { Request } from 'express';
import { AiService } from './ai.service';
import { EduFlowRole } from './eduflow.prompts';
import { ChatDto } from './dto/chat.dto';
import { TokenService } from '../infrastructure/security/token.service';

@UseGuards(ThrottlerGuard)
@Controller('ai')
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly tokenService: TokenService,
  ) {}

  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('chat')
  async chat(@Body() body: ChatDto, @Req() req: Request) {
    const role = this.extractRole(req);
    const answer = await this.aiService.generate(body.message, role);
    return { answer };
  }

  private extractRole(req: Request): EduFlowRole | null {
    const header = req.headers['authorization'] || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    const payload = this.tokenService.decode(match[1]);
    return (payload?.role as EduFlowRole) ?? null;
  }
}