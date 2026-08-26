import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError, ConflictError } from '../../common/domain/domain-error';
import { uid, nowIso } from '../../common/utils/repo-utils';
import { HomeworkRecord, HomeworkSubmissionRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class HomeworkService {
  constructor(private readonly db: MockDatabaseService) {}

  getAll(): HomeworkRecord[] {
    return [...this.db.homeworks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  getByTeacherId(teacherId: string): HomeworkRecord[] {
    return this.getAll().filter((h) => h.teacherId === teacherId);
  }

  getByClassId(classId: string): HomeworkRecord[] {
    return this.getAll().filter((h) => h.classId === classId);
  }

  getByClassIds(classIds: string[]): HomeworkRecord[] {
    const set = new Set(classIds);
    return this.getAll().filter((h) => set.has(h.classId));
  }

  findOne(id: string): HomeworkRecord {
    const h = this.db.homeworks.find((x) => x.id === id);
    if (!h) throw new NotFoundError('Devoir introuvable');
    return h;
  }

  create(dto: Partial<HomeworkRecord>): HomeworkRecord {
    const rec: HomeworkRecord = {
      id: uid('hw'),
      teacherId: dto.teacherId || '',
      classId: dto.classId || '',
      subjectId: dto.subjectId || '',
      title: dto.title || '',
      description: dto.description || '',
      dueDate: dto.dueDate || '',
      hasFile: dto.hasFile ?? false,
      fileName: dto.fileName ?? null,
      fileDataUrl: dto.fileDataUrl ?? null,
      createdAt: nowIso(),
    };
    this.db.homeworks.push(rec);
    return rec;
  }

  update(id: string, dto: Partial<HomeworkRecord>): HomeworkRecord {
    const idx = this.db.homeworks.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Devoir introuvable');
    const updated: HomeworkRecord = {
      ...this.db.homeworks[idx],
      ...dto,
      id,
    };
    this.db.homeworks[idx] = updated;
    return updated;
  }

  remove(id: string): void {
    const idx = this.db.homeworks.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Devoir introuvable');
    this.db.homeworks.splice(idx, 1);
  }

  // Submissions
  getSubmissions(homeworkId: string): HomeworkSubmissionRecord[] {
    return this.db.homeworkSubmissions.filter((s) => s.homeworkId === homeworkId);
  }

  getSubmissionForStudent(homeworkId: string, studentId: string): HomeworkSubmissionRecord | null {
    return this.db.homeworkSubmissions.find((s) => s.homeworkId === homeworkId && s.studentId === studentId) || null;
  }

  getSubmissionsByStudent(studentId: string): HomeworkSubmissionRecord[] {
    return this.db.homeworkSubmissions
      .filter((s) => s.studentId === studentId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  getSubmissionCounts(homeworkIds: string[]): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const id of homeworkIds) {
      counts[id] = this.db.homeworkSubmissions.filter((s) => s.homeworkId === id).length;
    }
    return counts;
  }

  submitHomework(homeworkId: string, studentId: string, opts: { note?: string; fileName?: string | null; fileDataUrl?: string | null }): HomeworkSubmissionRecord {
    const existing = this.getSubmissionForStudent(homeworkId, studentId);
    if (existing) throw new ConflictError('Devoir déjà rendu');
    const rec: HomeworkSubmissionRecord = {
      id: `hws-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      homeworkId,
      studentId,
      note: String(opts.note || '').trim(),
      fileName: opts.fileName ?? null,
      fileDataUrl: opts.fileDataUrl ?? null,
      createdAt: nowIso(),
    };
    this.db.homeworkSubmissions.push(rec);
    return rec;
  }
}