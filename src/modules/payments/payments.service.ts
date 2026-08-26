import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError, ValidationError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreatePaymentDto, InitiatePaymentDto, UpdatePaymentDto } from './dto/payment.dto';
import { PaymentRecord } from '../../infrastructure/mock/seed-data';

const TX_REF_RE = /^[A-Za-z0-9-]{8,16}$/;

function effectiveStatus(p: PaymentRecord): string {
  if (p.status === 'payé') return 'payé';
  if (p.status === 'en_attente') {
    const due = p.periodId ? '' : '';
    return 'en retard';
  }
  return p.status;
}

@Injectable()
export class PaymentsService {
  constructor(private readonly db: MockDatabaseService) {}

  private nextReference(): string {
    const year = new Date().getFullYear();
    const count = this.db.payments.length + 1;
    return `ECO-${year}-${String(count).padStart(4, '0')}`;
  }

  async findMany(opts: {
    page?: number; limit?: number; search?: string;
    studentId?: string; classId?: string; status?: string; periodId?: string;
  }) {
    let items = [...this.db.payments];
    if (opts.studentId) items = items.filter((p) => p.studentId === opts.studentId);
    if (opts.classId) items = items.filter((p) => p.classId === opts.classId);
    if (opts.status) items = items.filter((p) => effectiveStatus(p) === opts.status || p.status === opts.status);
    if (opts.periodId) items = items.filter((p) => p.periodId === opts.periodId);
    items = matchSearch(items, opts.search || '', ['reference', 'note'] as (keyof PaymentRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<PaymentRecord> {
    const p = this.db.payments.find((x) => x.id === id);
    if (!p) throw new NotFoundError('Paiement introuvable');
    return p;
  }

  async getByStudentId(studentId: string): Promise<PaymentRecord[]> {
    return this.db.payments.filter((p) => p.studentId === studentId);
  }

  async getStudentBalance(studentId: string) {
    const payments = this.db.payments.filter((p) => p.studentId === studentId);
    const expected = payments.filter((p) => p.status !== 'payé').reduce((s, p) => s + p.amount, 0);
    const paid = payments.filter((p) => p.status === 'payé').reduce((s, p) => s + p.amount, 0);
    const pending = payments.filter((p) => p.status === 'en_attente').reduce((s, p) => s + p.amount, 0);
    return { expected, paid, pending, balance: expected - paid, overdue: 0 };
  }

  async create(dto: CreatePaymentDto): Promise<PaymentRecord> {
    if (dto.method === 'mobile_money') {
      if (!dto.transactionRef || !TX_REF_RE.test(dto.transactionRef)) {
        throw new ValidationError('Référence de transaction mobile money invalide (8-16 caractères alphanumériques)');
      }
      if (!dto.operator) throw new ValidationError('Opérateur mobile money requis');
    }
    const rec: PaymentRecord = {
      id: uid('pay'),
      reference: this.nextReference(),
      studentId: dto.studentId,
      classId: dto.classId,
      periodId: dto.periodId || '',
      periodLabel: dto.periodLabel || '',
      amount: dto.amount,
      method: dto.method,
      status: 'payé',
      date: dto.date || new Date().toISOString().slice(0, 10),
      note: dto.note || '',
      transactionRef: dto.transactionRef ?? null,
      operator: dto.operator ?? null,
      phone: dto.phone ?? null,
      type: dto.type,
    };
    this.db.payments.push(rec);
    return rec;
  }

  async initiatePayment(dto: InitiatePaymentDto): Promise<PaymentRecord> {
    const rec: PaymentRecord = {
      id: uid('pay'),
      reference: this.nextReference(),
      studentId: dto.studentId,
      classId: dto.classId,
      periodId: dto.periodId,
      periodLabel: dto.periodLabel,
      amount: dto.amount,
      method: dto.method,
      status: 'en_attente',
      date: new Date().toISOString().slice(0, 10),
      note: '',
      transactionRef: dto.transactionRef ?? null,
      operator: dto.operator ?? null,
      phone: dto.phone ?? null,
    };
    this.db.payments.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdatePaymentDto): Promise<PaymentRecord> {
    const idx = this.db.payments.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Paiement introuvable');
    const p = this.db.payments[idx];
    const updated: PaymentRecord = {
      ...p,
      ...(dto.studentId !== undefined && { studentId: dto.studentId }),
      ...(dto.classId !== undefined && { classId: dto.classId }),
      ...(dto.periodId !== undefined && { periodId: dto.periodId }),
      ...(dto.periodLabel !== undefined && { periodLabel: dto.periodLabel }),
      ...(dto.amount !== undefined && { amount: dto.amount }),
      ...(dto.method !== undefined && { method: dto.method }),
      ...(dto.status !== undefined && { status: dto.status }),
      ...(dto.date !== undefined && { date: dto.date }),
      ...(dto.note !== undefined && { note: dto.note }),
      ...(dto.transactionRef !== undefined && { transactionRef: dto.transactionRef }),
      ...(dto.operator !== undefined && { operator: dto.operator }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
    };
    this.db.payments[idx] = updated;
    return updated;
  }

  async reconcile(id: string, reconciledBy: string): Promise<PaymentRecord> {
    const idx = this.db.payments.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Paiement introuvable');
    this.db.payments[idx] = {
      ...this.db.payments[idx],
      status: 'payé',
      reconciled: true,
      reconciledAt: new Date().toISOString(),
      reconciledBy,
    };
    return this.db.payments[idx];
  }

  async reconcileAll(reconciledBy: string): Promise<{ count: number }> {
    let count = 0;
    for (let i = 0; i < this.db.payments.length; i++) {
      if (this.db.payments[i].status === 'en_attente') {
        this.db.payments[i] = {
          ...this.db.payments[i],
          status: 'payé',
          reconciled: true,
          reconciledAt: new Date().toISOString(),
          reconciledBy,
        };
        count++;
      }
    }
    return { count };
  }

  async getPendingReconciliation(): Promise<PaymentRecord[]> {
    return this.db.payments.filter((p) => p.status === 'en_attente');
  }

  async getStats(opts: { classId?: string; periodId?: string; status?: string }) {
    let items = [...this.db.payments];
    if (opts.classId) items = items.filter((p) => p.classId === opts.classId);
    if (opts.periodId) items = items.filter((p) => p.periodId === opts.periodId);
    if (opts.status) items = items.filter((p) => p.status === opts.status);
    const total = items.reduce((s, p) => s + p.amount, 0);
    const totalCollected = items.filter((p) => p.status === 'payé').reduce((s, p) => s + p.amount, 0);
    const totalPending = items.filter((p) => p.status === 'en_attente').reduce((s, p) => s + p.amount, 0);
    const byClass: Record<string, number> = {};
    for (const p of items) byClass[p.classId] = (byClass[p.classId] || 0) + p.amount;
    const byPeriod: Record<string, number> = {};
    for (const p of items) byPeriod[p.periodId] = (byPeriod[p.periodId] || 0) + p.amount;
    return {
      total, totalCollected, totalPending,
      paidCount: items.filter((p) => p.status === 'payé').length,
      pendingCount: items.filter((p) => p.status === 'en_attente').length,
      byClass, byPeriod,
    };
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.payments.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Paiement introuvable');
    this.db.payments.splice(idx, 1);
  }
}