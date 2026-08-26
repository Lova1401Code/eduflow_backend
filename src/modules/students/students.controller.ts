import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto, UpdateStudentDto, RegisterStudentDto } from './dto/student.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('students')
@UseGuards(JwtAuthGuard)
export class StudentsController {
  constructor(private readonly svc: StudentsService) {}

  @Get()
  async list(@Query() q: PaginationDto & { classId?: string; status?: string }) {
    return this.svc.findMany({ page: q.page, limit: q.limit, search: q.search, classId: q.classId, status: q.status });
  }

  @Get('by-class/:classId')
  async byClass(@Param('classId') classId: string) {
    return this.svc.getByClassIds([classId]);
  }

  @Get('by-link-code/:code')
  async byLinkCode(@Param('code') code: string) {
    return this.svc.getByLinkCode(code);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateStudentDto) {
    return this.svc.create(dto);
  }

  @Post('register')
  async register(@Body() dto: RegisterStudentDto) {
    return this.svc.registerStudent(dto);
  }

  @Post(':id/regenerate-link-code')
  async regenerateLinkCode(@Param('id') id: string) {
    return this.svc.regenerateLinkCode(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateStudentDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}