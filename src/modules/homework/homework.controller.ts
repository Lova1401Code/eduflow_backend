import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { HomeworkService } from './homework.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

export class CreateHomeworkDto {
  teacherId: string;
  classId: string;
  subjectId?: string;
  title: string;
  description?: string;
  dueDate: string;
  hasFile?: boolean;
  fileName?: string | null;
  fileDataUrl?: string | null;
}

export class SubmitHomeworkDto {
  studentId: string;
  note?: string;
  fileName?: string | null;
  fileDataUrl?: string | null;
}

@Controller('homeworks')
@UseGuards(JwtAuthGuard)
export class HomeworkController {
  constructor(private readonly svc: HomeworkService) {}

  @Get()
  async list(@Query('teacherId') teacherId?: string, @Query('classId') classId?: string) {
    if (teacherId) return this.svc.getByTeacherId(teacherId);
    if (classId) return this.svc.getByClassId(classId);
    return this.svc.getAll();
  }

  @Get('by-teacher/:teacherId')
  async byTeacher(@Param('teacherId') teacherId: string) {
    return this.svc.getByTeacherId(teacherId);
  }

  @Get('by-class/:classId')
  async byClass(@Param('classId') classId: string) {
    return this.svc.getByClassId(classId);
  }

  @Get('submission-counts')
  async submissionCounts(@Query('ids') ids?: string) {
    return this.svc.getSubmissionCounts(ids ? ids.split(',') : []);
  }

  @Get('submissions/by-student/:studentId')
  async submissionsByStudent(@Param('studentId') studentId: string) {
    return this.svc.getSubmissionsByStudent(studentId);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Get(':homeworkId/submissions')
  async submissions(@Param('homeworkId') homeworkId: string) {
    return this.svc.getSubmissions(homeworkId);
  }

  @Get(':homeworkId/submissions/:studentId')
  async submissionForStudent(@Param('homeworkId') homeworkId: string, @Param('studentId') studentId: string) {
    return this.svc.getSubmissionForStudent(homeworkId, studentId);
  }

  @Post()
  async create(@Body() dto: CreateHomeworkDto) {
    return this.svc.create(dto);
  }

  @Post(':homeworkId/submit')
  async submit(@Param('homeworkId') homeworkId: string, @Body() dto: SubmitHomeworkDto) {
    return this.svc.submitHomework(homeworkId, dto.studentId, dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<CreateHomeworkDto>) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    this.svc.remove(id);
    return { success: true };
  }
}