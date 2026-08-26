import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

export class SendDto {
  channel: string;
  to: string;
  subject?: string;
  body?: string;
}

@Controller('delivery')
@UseGuards(JwtAuthGuard)
export class DeliveryController {
  constructor(private readonly svc: DeliveryService) {}

  @Get('outbox')
  async outbox() {
    return this.svc.getAll();
  }

  @Get('stats')
  async stats() {
    return this.svc.getStats();
  }

  @Post('send')
  async send(@Body() dto: SendDto) {
    return this.svc.send(dto);
  }
}