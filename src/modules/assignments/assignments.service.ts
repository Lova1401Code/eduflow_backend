import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError, ConflictError } from '../../common/domain/domain-error';
import { uid, nowIso } from '../../common/utils/repo-utils';
import { AssignmentRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class AssignmentsService {
  constructor(private readonly db: MockDatabaseService) {}

  getAll(): AssignmentRecord[] {
    return this.db.assignments;
  }

  getByTeacherId(teacherId: string): AssignmentRecord[] {
    return this.db.assignments.filter((a) => a.teacherId === teacherId);
  }

  getByClassId(classId: string): AssignmentRecord[] {
    return this.db.assignments.filter((a) => a.classId === classId);
  }

  getSubjectIdsByTeacher(teacherId: string): string[] {
    return [...new Set(this.getByTeacherId(teacherId).map((a) => a.subjectId))];
  }

  getClassIdsByTeacher(teacherId: string): string[] {
    return [...new Set(this.getByTeacherId(teacherId).map((a) => a.classId))];
  }

  private syncClassResponsible(classId: string, teacherId: string | null): void {
    const idx = this.db.classes.findIndex((c) => c.id === classId);
    if (idx === -1) return;
    this.db.classes[idx] = { ...this.db.classes[idx], teacherId };
  }

  private clearClassResponsible(classId: string, exceptTeacherId: string | null = null): void {
    for (const a of this.db.assignments) {
      if (a.classId === classId && a.isResponsible && a.teacherId !== exceptTeacherId) {
        a.isResponsible = false;
      }
    }
  }

  assignAllSubjects(teacherId: string, classId: string, isResponsible = false): { created: number } {
    const existing = new Set(
      this.db.assignments.filter((a) => a.teacherId === teacherId && a.classId === classId).map((a) => a.subjectId),
    );
    let created = 0;
    for (const subject of this.db.subjects) {
      if (existing.has(subject.id)) continue;
      this.db.assignments.unshift({
        id: uid('asg'),
        teacherId,
        classId,
        subjectId: subject.id,
        isResponsible: false,
        createdAt: nowIso(),
      });
      created++;
    }
    if (isResponsible) {
      this.clearClassResponsible(classId, teacherId);
      const target = this.db.assignments.find((a) => a.teacherId === teacherId && a.classId === classId);
      if (target) target.isResponsible = true;
      this.syncClassResponsible(classId, teacherId);
    }
    return { created };
  }

  create(dto: { teacherId: string; classId: string; subjectId: string; isResponsible?: boolean }): AssignmentRecord {
    const duplicate = this.db.assignments.find(
      (a) => a.teacherId === dto.teacherId && a.classId === dto.classId && a.subjectId === dto.subjectId,
    );
    if (duplicate) throw new ConflictError('Cette affectation existe déjà');
    if (dto.isResponsible) {
      this.clearClassResponsible(dto.classId, dto.teacherId);
      this.syncClassResponsible(dto.classId, dto.teacherId);
    }
    const rec: AssignmentRecord = {
      id: uid('asg'),
      teacherId: dto.teacherId,
      classId: dto.classId,
      subjectId: dto.subjectId,
      isResponsible: dto.isResponsible ?? false,
      createdAt: nowIso(),
    };
    this.db.assignments.push(rec);
    return rec;
  }

  update(id: string, dto: { teacherId?: string; classId?: string; subjectId?: string; isResponsible?: boolean }): AssignmentRecord {
    const idx = this.db.assignments.findIndex((a) => a.id === id);
    if (idx === -1) throw new NotFoundError('Affectation introuvable');
    const existing = this.db.assignments[idx];
    const wasResponsible = Boolean(existing.isResponsible);
    const willBeResponsible = Boolean(dto.isResponsible);
    const classChanged = dto.classId && dto.classId !== existing.classId;
    if (wasResponsible && (classChanged || !willBeResponsible)) {
      this.syncClassResponsible(existing.classId, null);
    }
    if (willBeResponsible && (classChanged || !wasResponsible)) {
      this.clearClassResponsible(dto.classId || existing.classId, dto.teacherId || existing.teacherId);
      this.syncClassResponsible(dto.classId || existing.classId, dto.teacherId || existing.teacherId);
    }
    const updated: AssignmentRecord = {
      ...existing,
      ...(dto.teacherId !== undefined && { teacherId: dto.teacherId }),
      ...(dto.classId !== undefined && { classId: dto.classId }),
      ...(dto.subjectId !== undefined && { subjectId: dto.subjectId }),
      ...(dto.isResponsible !== undefined && { isResponsible: dto.isResponsible }),
    };
    this.db.assignments[idx] = updated;
    return updated;
  }

  remove(id: string): void {
    const idx = this.db.assignments.findIndex((a) => a.id === id);
    if (idx === -1) throw new NotFoundError('Affectation introuvable');
    const existing = this.db.assignments[idx];
    if (existing.isResponsible) {
      this.syncClassResponsible(existing.classId, null);
    }
    this.db.assignments.splice(idx, 1);
  }

  bulkRemove(ids: string[]): void {
    for (const id of ids) {
      const a = this.db.assignments.find((x) => x.id === id);
      if (a?.isResponsible) this.syncClassResponsible(a.classId, null);
    }
    const remaining = this.db.assignments.filter((a) => !ids.includes(a.id));
    this.db.assignments.splice(0, this.db.assignments.length, ...remaining);
  }
}