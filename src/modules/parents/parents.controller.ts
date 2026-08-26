import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ParentsService } from './parents.service';
import { CreateParentDto, UpdateParentDto, RegisterParentDto } from './dto/parent.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('parents')
@UseGuards(JwtAuthGuard)
export class ParentsController {
  constructor(private readonly svc: ParentsService) {}

  @Get()
  async list(@Query() q: PaginationDto) {
    return this.svc.findMany({ page: q.page, limit: q.limit, search: q.search });
  }

  @Get('by-student/:studentId')
  async byStudent(@Param('studentId') studentId: string) {
    return this.svc.getByStudentId(studentId);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateParentDto) {
    return this.svc.create(dto);
  }

  @Post('register')
  async register(@Body() dto: RegisterParentDto) {
    return this.svc.registerParent(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateParentDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}