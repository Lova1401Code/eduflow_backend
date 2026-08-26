import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { NewsService } from './news.service';
import { CreateNewsDto, UpdateNewsDto } from './dto/news.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('news')
@UseGuards(JwtAuthGuard)
export class NewsController {
  constructor(private readonly svc: NewsService) {}

  @Get()
  async list(@Query() q: PaginationDto & { category?: string }) {
    return this.svc.findMany({ page: q.page, limit: q.limit, search: q.search, category: q.category });
  }

  @Get('recent')
  async recent(@Query('limit') limit?: string) {
    return this.svc.getRecent(limit ? Number(limit) : 4);
  }

  @Get('by-slug/:slug')
  async bySlug(@Param('slug') slug: string) {
    return this.svc.findBySlug(slug);
  }

  @Get('by-category/:category')
  async byCategory(@Param('category') category: string) {
    return this.svc.findMany({ category });
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateNewsDto) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateNewsDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}