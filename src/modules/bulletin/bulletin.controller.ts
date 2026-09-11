import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { BulletinService } from './bulletin.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('bulletin')
@UseGuards(JwtAuthGuard)
export class BulletinController {
  constructor(private readonly svc: BulletinService) {}

  @Get('config')
  config() {
    return this.svc.getConfig();
  }

  @Get('periods')
  periods() {
    return this.svc.getPeriods();
  }

  @Get(':studentId/:periodId')
  bulletin(@Param('studentId') studentId: string, @Param('periodId') periodId: string) {
    return this.svc.getBulletin(studentId, periodId);
  }
}