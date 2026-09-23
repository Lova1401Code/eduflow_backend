import { Body, Controller, Post, Req } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { AiService } from './ai.service';
import { EduFlowRole } from './eduflow.prompts';

@Controller('ai')
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('chat')
  async chat(@Body() body: { message: string }, @Req() req: Request) {
    const role = this.extractRole(req);
    const answer = await this.aiService.generate(body.message, role);

    return { answer };
  }

  private extractRole(req: Request): EduFlowRole | null {
    const header = req.headers['authorization'] || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    try {
      const payload = this.jwtService.verify<{ sub: string; role: string }>(match[1]);
      return (payload.role as EduFlowRole) ?? null;
    } catch {
      return null;
    }
  }
}