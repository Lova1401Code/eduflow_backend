import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AbsencesService } from './absences.service';
import {
  CreateAbsenceDto, UpdateAbsenceDto, UpdateJustificationDto, SubmitJustificationDto,
} from './dto/absence.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('absences')
@UseGuards(JwtAuthGuard)
export class AbsencesController {
  constructor(private readonly svc: AbsencesService) {}

  @Get()
  async list(@Query() q: PaginationDto & {
    studentId?: string; teacherId?: string; classId?: string; status?: string; justified?: string;
  }) {
    return this.svc.findMany({
      page: q.page, limit: q.limit, search: q.search,
      studentId: q.studentId, teacherId: q.teacherId, classId: q.classId,
      status: q.status, justified: q.justified !== undefined ? q.justified === 'true' : undefined,
    });
  }

  @Get('stats')
  async stats(@Query() q: {
    classId?: string; subjectId?: string; teacherId?: string; startDate?: string; endDate?: string;
  }) {
    return this.svc.getStats({
      classId: q.classId, subjectId: q.subjectId, teacherId: q.teacherId,
      startDate: q.startDate, endDate: q.endDate,
    });
  }

  @Get('pending-justifications')
  async pendingJustifications() {
    return this.svc.getPendingJustifications();
  }

  @Get('by-student/:studentId')
  async byStudent(@Param('studentId') studentId: string) {
    return this.svc.getByStudentId(studentId);
  }

  @Get('by-teacher/:teacherId')
  async byTeacher(@Param('teacherId') teacherId: string) {
    return this.svc.getByTeacherId(teacherId);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateAbsenceDto) {
    return this.svc.create(dto);
  }

  @Post('bulk')
  async bulkCreate(@Body() body: { records: CreateAbsenceDto[] }) {
    return this.svc.bulkCreate(body.records || []);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateAbsenceDto) {
    return this.svc.update(id, dto);
  }

  @Patch(':id/justification')
  async updateJustification(@Param('id') id: string, @Body() dto: UpdateJustificationDto) {
    return this.svc.updateJustification(id, dto);
  }

  @Post(':id/submit-justification')
  async submitJustification(@Param('id') id: string, @Body() dto: SubmitJustificationDto) {
    return this.svc.submitJustification(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}