import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid, nowIso } from '../../common/utils/repo-utils';
import { CreateAbsenceDto, UpdateAbsenceDto, UpdateJustificationDto, SubmitJustificationDto } from './dto/absence.dto';
import { AbsenceRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class AbsencesService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: {
    page?: number; limit?: number; search?: string;
    studentId?: string; teacherId?: string; classId?: string; status?: string; justified?: boolean;
  }) {
    let items = [...this.db.absences];
    if (opts.studentId) items = items.filter((a) => a.studentId === opts.studentId);
    if (opts.teacherId) items = items.filter((a) => a.teacherId === opts.teacherId);
    if (opts.classId) items = items.filter((a) => a.classId === opts.classId);
    if (opts.status) items = items.filter((a) => a.status === opts.status);
    if (opts.justified !== undefined) items = items.filter((a) => a.justified === opts.justified);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<AbsenceRecord> {
    const a = this.db.absences.find((x) => x.id === id);
    if (!a) throw new NotFoundError('Absence introuvable');
    return a;
  }

  async getByStudentId(studentId: string): Promise<AbsenceRecord[]> {
    return this.db.absences.filter((a) => a.studentId === studentId);
  }

  async getByStudentIds(studentIds: string[]): Promise<AbsenceRecord[]> {
    return this.db.absences.filter((a) => studentIds.includes(a.studentId));
  }

  async getByTeacherId(teacherId: string): Promise<AbsenceRecord[]> {
    return this.db.absences.filter((a) => a.teacherId === teacherId);
  }

  async getByClassAndDate(classId: string, date: string): Promise<AbsenceRecord[]> {
    return this.db.absences.filter((a) => a.classId === classId && a.date === date);
  }

  async getByClassIds(classIds: string[]): Promise<AbsenceRecord[]> {
    return this.db.absences.filter((a) => classIds.includes(a.classId));
  }

  async bulkCreate(records: CreateAbsenceDto[]): Promise<AbsenceRecord[]> {
    const created: AbsenceRecord[] = [];
    for (const dto of records) {
      const rec = this.makeRecord(dto);
      this.db.absences.push(rec);
      created.push(rec);
    }
    return created;
  }

  async create(dto: CreateAbsenceDto): Promise<AbsenceRecord> {
    const rec = this.makeRecord(dto);
    this.db.absences.push(rec);
    return rec;
  }

  private makeRecord(dto: CreateAbsenceDto): AbsenceRecord {
    const ts = nowIso();
    return {
      id: uid('abs'),
      studentId: dto.studentId,
      classId: dto.classId,
      subjectId: dto.subjectId,
      teacherId: dto.teacherId,
      date: dto.date,
      startTime: dto.startTime,
      endTime: dto.endTime,
      status: dto.status,
      justified: dto.justified ?? false,
      justification: dto.justification ?? null,
      justificationStatus: dto.justified ? 'approved' : 'none',
      attachment: dto.attachment ?? null,
      attachmentName: dto.attachmentName ?? null,
      note: dto.note || '',
      createdAt: ts,
    };
  }

  async update(id: string, dto: UpdateAbsenceDto): Promise<AbsenceRecord> {
    const idx = this.db.absences.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Absence introuvable');
    const a = this.db.absences[idx];
    const updated: AbsenceRecord = {
      ...a,
      ...(dto.studentId !== undefined && { studentId: dto.studentId }),
      ...(dto.classId !== undefined && { classId: dto.classId }),
      ...(dto.subjectId !== undefined && { subjectId: dto.subjectId }),
      ...(dto.teacherId !== undefined && { teacherId: dto.teacherId }),
      ...(dto.date !== undefined && { date: dto.date }),
      ...(dto.startTime !== undefined && { startTime: dto.startTime }),
      ...(dto.endTime !== undefined && { endTime: dto.endTime }),
      ...(dto.status !== undefined && { status: dto.status }),
      ...(dto.justified !== undefined && { justified: dto.justified }),
      ...(dto.justification !== undefined && { justification: dto.justification }),
      ...(dto.note !== undefined && { note: dto.note }),
    };
    this.db.absences[idx] = updated;
    return updated;
  }

  async updateJustification(id: string, dto: UpdateJustificationDto): Promise<AbsenceRecord> {
    const idx = this.db.absences.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Absence introuvable');
    this.db.absences[idx] = {
      ...this.db.absences[idx],
      justified: dto.justified,
      justification: dto.justification ?? this.db.absences[idx].justification,
      justificationStatus: dto.justified ? 'approved' : 'refused',
    };
    return this.db.absences[idx];
  }

  async submitJustification(id: string, dto: SubmitJustificationDto): Promise<AbsenceRecord> {
    const idx = this.db.absences.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Absence introuvable');
    this.db.absences[idx] = {
      ...this.db.absences[idx],
      justification: dto.justification,
      attachment: dto.attachment ?? null,
      attachmentName: dto.attachmentName ?? null,
      justificationStatus: 'pending',
    };
    return this.db.absences[idx];
  }

  async getPendingJustifications(): Promise<AbsenceRecord[]> {
    return this.db.absences.filter((a) => a.justificationStatus === 'pending');
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.absences.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Absence introuvable');
    this.db.absences.splice(idx, 1);
  }

  async getStats(opts: {
    classId?: string; subjectId?: string; teacherId?: string; startDate?: string; endDate?: string;
  }) {
    let items = [...this.db.absences];
    if (opts.classId) items = items.filter((a) => a.classId === opts.classId);
    if (opts.subjectId) items = items.filter((a) => a.subjectId === opts.subjectId);
    if (opts.teacherId) items = items.filter((a) => a.teacherId === opts.teacherId);
    if (opts.startDate) items = items.filter((a) => a.date >= opts.startDate!);
    if (opts.endDate) items = items.filter((a) => a.date <= opts.endDate!);

    const byStatus = { absent: 0, retard: 0, absent_journee: 0 };
    for (const a of items) byStatus[a.status as keyof typeof byStatus]++;
    const justified = items.filter((a) => a.justified).length;
    const unjustified = items.length - justified;

    const byClass: Record<string, number> = {};
    for (const a of items) byClass[a.classId] = (byClass[a.classId] || 0) + 1;

    const bySubject: Record<string, number> = {};
    for (const a of items) bySubject[a.subjectId] = (bySubject[a.subjectId] || 0) + 1;

    return { total: items.length, byStatus, justified, unjustified, byClass, bySubject };
  }
}