import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ClassesService } from './classes.service';
import { CreateClassDto, UpdateClassDto, UpdateRoomDto } from './dto/class.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('classes')
@UseGuards(JwtAuthGuard)
export class ClassesController {
  constructor(private readonly svc: ClassesService) {}

  @Get()
  async list(@Query() q: PaginationDto & { level?: string }) {
    return this.svc.findMany({ page: q.page, limit: q.limit, search: q.search, level: q.level });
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
  async create(@Body() dto: CreateClassDto) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateClassDto) {
    return this.svc.update(id, dto);
  }

  @Patch(':id/room')
  async updateRoom(@Param('id') id: string, @Body() dto: UpdateRoomDto) {
    return this.svc.updateRoom(id, dto.room);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}