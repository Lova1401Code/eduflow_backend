import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto, MarkAllReadDto } from './dto/notification.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly svc: NotificationsService) {}

  @Get()
  async list() {
    return this.svc.getAll();
  }

  @Get('for-role/:role')
  async forRole(@Param('role') role: string, @Query('studentIds') studentIds?: string) {
    const ids = studentIds ? studentIds.split(',') : [];
    return this.svc.getForRole(role, ids);
  }

  @Get('unread-count/:role')
  async unreadCount(@Param('role') role: string, @Query('studentIds') studentIds?: string) {
    const ids = studentIds ? studentIds.split(',') : [];
    return { count: this.svc.unreadCount(role, ids) };
  }

  @Post()
  async create(@Body() dto: CreateNotificationDto) {
    return this.svc.add(dto);
  }

  @Patch(':id/read')
  async markAsRead(@Param('id') id: string) {
    this.svc.markAsRead(id);
    return { success: true };
  }

  @Post('mark-all-read')
  async markAllRead(@Body() dto: MarkAllReadDto) {
    this.svc.markAllRead(dto);
    return { success: true };
  }
}