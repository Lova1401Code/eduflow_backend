import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { GradesService } from './grades.service';
import { CreateGradeDto, UpdateGradeDto } from './dto/grade.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('grades')
@UseGuards(JwtAuthGuard)
export class GradesController {
  constructor(private readonly svc: GradesService) {}

  @Get()
  async list(@Query() q: PaginationDto & {
    studentId?: string; teacherId?: string; classId?: string; subjectId?: string; periodId?: string;
  }) {
    return this.svc.findMany({
      page: q.page, limit: q.limit, search: q.search,
      studentId: q.studentId, teacherId: q.teacherId, classId: q.classId,
      subjectId: q.subjectId, periodId: q.periodId,
    });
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
  async create(@Body() dto: CreateGradeDto) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateGradeDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}