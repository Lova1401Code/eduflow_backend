import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { DisciplinesService } from './disciplines.service';
import { CreateDisciplineDto, UpdateDisciplineDto } from './dto/discipline.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequestUser } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('disciplines')
@UseGuards(JwtAuthGuard)
export class DisciplinesController {
  constructor(private readonly svc: DisciplinesService) {}

  @Get()
  async list(@Query() q: PaginationDto) {
    return this.svc.findMany({ page: q.page, limit: q.limit, search: q.search });
  }

  @Get('by-role/:role')
  async byRole(@Param('role') role: string) {
    return this.svc.getByRole(role);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateDisciplineDto) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateDisciplineDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}