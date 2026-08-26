import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreateGradeDto, UpdateGradeDto } from './dto/grade.dto';
import { GradeRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class GradesService {
  constructor(private readonly db: MockDatabaseService) {}

  private derivePeriodId(date: string): string {
    const cfg = this.db.academicConfig;
    for (const p of cfg.periods) {
      if (date >= p.start && date <= p.end) return p.id;
    }
    return '';
  }

  private enrich(rec: GradeRecord): GradeRecord {
    if (!rec.periodId) rec.periodId = this.derivePeriodId(rec.date);
    return rec;
  }

  async findMany(opts: {
    page?: number; limit?: number; search?: string;
    studentId?: string; teacherId?: string; classId?: string; subjectId?: string; periodId?: string;
  }) {
    let items = this.db.grades.map((g) => this.enrich({ ...g }));
    if (opts.studentId) items = items.filter((g) => g.studentId === opts.studentId);
    if (opts.teacherId) items = items.filter((g) => g.teacherId === opts.teacherId);
    if (opts.classId) items = items.filter((g) => g.classId === opts.classId);
    if (opts.subjectId) items = items.filter((g) => g.subjectId === opts.subjectId);
    if (opts.periodId) items = items.filter((g) => g.periodId === opts.periodId);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<GradeRecord> {
    const g = this.db.grades.find((x) => x.id === id);
    if (!g) throw new NotFoundError('Note introuvable');
    return this.enrich({ ...g });
  }

  async getByStudentId(studentId: string): Promise<GradeRecord[]> {
    return this.db.grades.filter((g) => g.studentId === studentId).map((g) => this.enrich({ ...g }));
  }

  async getByTeacherId(teacherId: string): Promise<GradeRecord[]> {
    return this.db.grades.filter((g) => g.teacherId === teacherId).map((g) => this.enrich({ ...g }));
  }

  async getByClassIds(classIds: string[]): Promise<GradeRecord[]> {
    return this.db.grades.filter((g) => classIds.includes(g.classId)).map((g) => this.enrich({ ...g }));
  }

  async create(dto: CreateGradeDto): Promise<GradeRecord> {
    const date = dto.date || new Date().toISOString().slice(0, 10);
    const rec: GradeRecord = {
      id: uid('grd'),
      studentId: dto.studentId,
      classId: dto.classId,
      subjectId: dto.subjectId,
      teacherId: dto.teacherId,
      type: dto.type,
      score: dto.score,
      coefficient: dto.coefficient ?? 1,
      date,
      comment: dto.comment || '',
      periodId: this.derivePeriodId(date),
    };
    this.db.grades.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateGradeDto): Promise<GradeRecord> {
    const idx = this.db.grades.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Note introuvable');
    const g = this.db.grades[idx];
    const updated: GradeRecord = {
      ...g,
      ...(dto.studentId !== undefined && { studentId: dto.studentId }),
      ...(dto.classId !== undefined && { classId: dto.classId }),
      ...(dto.subjectId !== undefined && { subjectId: dto.subjectId }),
      ...(dto.teacherId !== undefined && { teacherId: dto.teacherId }),
      ...(dto.type !== undefined && { type: dto.type }),
      ...(dto.score !== undefined && { score: dto.score }),
      ...(dto.coefficient !== undefined && { coefficient: dto.coefficient }),
      ...(dto.date !== undefined && { date: dto.date }),
      ...(dto.comment !== undefined && { comment: dto.comment }),
    };
    updated.periodId = this.derivePeriodId(updated.date);
    this.db.grades[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.grades.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Note introuvable');
    this.db.grades.splice(idx, 1);
  }
}