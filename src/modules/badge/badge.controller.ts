import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { BadgeService } from './badge.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('badge')
@UseGuards(JwtAuthGuard)
export class BadgeController {
  constructor(private readonly svc: BadgeService) {}

  @Get('student/:studentId')
  studentBadge(@Param('studentId') studentId: string) {
    return this.svc.getStudentBadge(studentId);
  }

  @Get('teacher/:teacherId')
  teacherBadge(@Param('teacherId') teacherId: string) {
    return this.svc.getTeacherBadge(teacherId);
  }
}