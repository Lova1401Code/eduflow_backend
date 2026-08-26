import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { TimetableService } from './timetable.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { TimetableSlotRecord } from '../../infrastructure/mock/seed-data';

@Controller('timetable')
@UseGuards(JwtAuthGuard)
export class TimetableController {
  constructor(private readonly svc: TimetableService) {}

  @Get()
  async list() {
    return this.svc.getAll();
  }

  @Get('by-class/:classId')
  async byClass(@Param('classId') classId: string) {
    return this.svc.getByClassId(classId);
  }

  @Get('by-class/:classId/names')
  async byClassWithNames(@Param('classId') classId: string) {
    return this.svc.getByClassWithNames(classId);
  }

  @Get('by-teacher/:teacherId')
  async byTeacher(@Param('teacherId') teacherId: string) {
    return this.svc.getByTeacherId(teacherId);
  }

  @Put(':classId')
  async saveSlots(@Param('classId') classId: string, @Body('slots') slots: TimetableSlotRecord[]) {
    return this.svc.saveClassSlots(classId, slots || []);
  }

  @Post(':classId/slot')
  async addSlot(@Param('classId') classId: string, @Body() slot: Omit<TimetableSlotRecord, 'id'>) {
    return this.svc.addSlot(classId, slot);
  }

  @Delete(':classId/slot/:slotId')
  async removeSlot(@Param('classId') classId: string, @Param('slotId') slotId: string) {
    this.svc.removeSlot(classId, slotId);
    return { success: true };
  }

  @Delete(':classId')
  async clearClass(@Param('classId') classId: string) {
    this.svc.clearClass(classId);
    return { success: true };
  }
}