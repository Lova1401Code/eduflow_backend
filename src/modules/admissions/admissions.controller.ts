import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AdmissionsService } from './admissions.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

export class ApplyDto {
  firstName: string;
  lastName: string;
  gender: string;
  birthDate: string;
  phone: string;
  email: string;
  parentName: string;
  levelRequested: string;
  exam: string;
  year: string;
  notes?: string;
}

export class SetStatusDto {
  status: string;
}

@Controller('admission-requests')
@UseGuards(JwtAuthGuard)
export class AdmissionsController {
  constructor(private readonly svc: AdmissionsService) {}

  @Get()
  async list() {
    return this.svc.getAll();
  }

  @Get('admitted/:exam/:year')
  async admitted(@Param('exam') exam: string, @Param('year') year: string) {
    return this.svc.getAdmittedByExam(exam, year);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post('apply')
  async apply(@Body() dto: ApplyDto) {
    return this.svc.apply(dto);
  }

  @Patch(':id/status')
  async setStatus(@Param('id') id: string, @Body() dto: SetStatusDto) {
    return this.svc.setStatus(id, dto.status);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    this.svc.remove(id);
    return { success: true };
  }
}