import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ExamResultsService } from './exam-results.service';
import { CreateExamResultDto, UpdateExamResultDto } from './dto/exam-result.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('exam-results')
@UseGuards(JwtAuthGuard)
export class ExamResultsController {
  constructor(private readonly svc: ExamResultsService) {}

  @Get()
  async list(@Query() q: PaginationDto) {
    return this.svc.findMany({ page: q.page, limit: q.limit, search: q.search });
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateExamResultDto) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateExamResultDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}