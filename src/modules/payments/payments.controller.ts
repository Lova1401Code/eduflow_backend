import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto, InitiatePaymentDto, UpdatePaymentDto } from './dto/payment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequestUser } from '../../common/guards/jwt-auth.guard';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly svc: PaymentsService) {}

  @Get()
  async list(@Query() q: PaginationDto & {
    studentId?: string; classId?: string; status?: string; periodId?: string;
  }) {
    return this.svc.findMany({
      page: q.page, limit: q.limit, search: q.search,
      studentId: q.studentId, classId: q.classId, status: q.status, periodId: q.periodId,
    });
  }

  @Get('stats')
  async stats(@Query() q: { classId?: string; periodId?: string; status?: string }) {
    return this.svc.getStats({ classId: q.classId, periodId: q.periodId, status: q.status });
  }

  @Get('pending-reconciliation')
  @Roles('super_admin', 'admin')
  async pendingReconciliation() {
    return this.svc.getPendingReconciliation();
  }

  @Get('balance/:studentId')
  async balance(@Param('studentId') studentId: string) {
    return this.svc.getStudentBalance(studentId);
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
  async create(@Body() dto: CreatePaymentDto) {
    return this.svc.create(dto);
  }

  @Post('initiate')
  async initiate(@Body() dto: InitiatePaymentDto) {
    return this.svc.initiatePayment(dto);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdatePaymentDto) {
    return this.svc.update(id, dto);
  }

  @Post(':id/reconcile')
  @Roles('super_admin', 'admin')
  async reconcile(@CurrentUser() user: RequestUser, @Param('id') id: string) {
    return this.svc.reconcile(id, user.id);
  }

  @Post('reconcile-all')
  @Roles('super_admin', 'admin')
  async reconcileAll(@CurrentUser() user: RequestUser) {
    return this.svc.reconcileAll(user.id);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.svc.remove(id);
    return { success: true };
  }
}