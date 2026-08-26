import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AssignmentsService } from './assignments.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

export class CreateAssignmentDto {
  teacherId: string;
  classId: string;
  subjectId: string;
  isResponsible?: boolean;
}

export class AssignAllDto {
  teacherId: string;
  classId: string;
  isResponsible?: boolean;
}

export class BulkRemoveDto {
  ids: string[];
}

@Controller('assignments')
@UseGuards(JwtAuthGuard)
export class AssignmentsController {
  constructor(private readonly svc: AssignmentsService) {}

  @Get()
  async list() {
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

  @Get('subjects-by-teacher/:teacherId')
  async subjectsByTeacher(@Param('teacherId') teacherId: string) {
    return this.svc.getSubjectIdsByTeacher(teacherId);
  }

  @Get('classes-by-teacher/:teacherId')
  async classesByTeacher(@Param('teacherId') teacherId: string) {
    return this.svc.getClassIdsByTeacher(teacherId);
  }

  @Post()
  async create(@Body() dto: CreateAssignmentDto) {
    return this.svc.create(dto);
  }

  @Post('assign-all')
  async assignAll(@Body() dto: AssignAllDto) {
    return this.svc.assignAllSubjects(dto.teacherId, dto.classId, dto.isResponsible);
  }

  @Post('bulk-remove')
  async bulkRemove(@Body() dto: BulkRemoveDto) {
    this.svc.bulkRemove(dto.ids || []);
    return { success: true };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: CreateAssignmentDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    this.svc.remove(id);
    return { success: true };
  }
}