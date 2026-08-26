import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { AcademicConfigService } from './academic-config.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AcademicConfigRecord } from '../../infrastructure/mock/seed-data';

@Controller('academic-config')
@UseGuards(JwtAuthGuard)
export class AcademicConfigController {
  constructor(private readonly svc: AcademicConfigService) {}

  @Get()
  get() {
    return this.svc.getConfig();
  }

  @Put()
  save(@Body() config: AcademicConfigRecord) {
    return this.svc.saveConfig(config);
  }
}