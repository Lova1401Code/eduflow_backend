import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { PortalService } from './portal.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('portal')
@UseGuards(JwtAuthGuard)
export class PortalController {
  constructor(private readonly svc: PortalService) {}

  @Get('parent/dashboard')
  async parentDashboard(@Query('studentIds') studentIds?: string) {
    const ids = studentIds ? studentIds.split(',') : [];
    return this.svc.getParentDashboard(ids);
  }

  @Get('parent/grades/:studentId')
  async parentGrades(@Param('studentId') studentId: string) {
    return this.svc.getChildGrades(studentId);
  }

  @Get('parent/absences/:studentId')
  async parentAbsences(@Param('studentId') studentId: string) {
    return this.svc.getChildAbsences(studentId);
  }

  @Get('student/context/:studentId')
  async studentContext(@Param('studentId') studentId: string) {
    return this.svc.getStudentContext(studentId);
  }

  @Get('student/schedule/:studentId')
  async studentSchedule(@Param('studentId') studentId: string) {
    return this.svc.getStudentSchedule(studentId);
  }
}