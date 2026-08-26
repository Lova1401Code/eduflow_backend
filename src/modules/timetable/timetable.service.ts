import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { uid } from '../../common/utils/repo-utils';
import { TimetableRecord, TimetableSlotRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class TimetableService {
  constructor(private readonly db: MockDatabaseService) {}

  getAll(): TimetableRecord[] {
    return this.db.timetable;
  }

  getByClassId(classId: string): TimetableRecord {
    const entry = this.db.timetable.find((t) => t.classId === classId);
    return entry || { classId, slots: [] };
  }

  saveClassSlots(classId: string, slots: TimetableSlotRecord[]): TimetableRecord {
    const idx = this.db.timetable.findIndex((t) => t.classId === classId);
    const entry: TimetableRecord = { classId, slots };
    if (idx === -1) this.db.timetable.push(entry);
    else this.db.timetable[idx] = entry;
    return entry;
  }

  addSlot(classId: string, slot: Omit<TimetableSlotRecord, 'id'>): TimetableSlotRecord {
    const current = this.getByClassId(classId);
    const slotWithId: TimetableSlotRecord = { id: uid('slot'), ...slot };
    this.saveClassSlots(classId, [...(current.slots || []), slotWithId]);
    return slotWithId;
  }

  removeSlot(classId: string, slotId: string): void {
    const current = this.getByClassId(classId);
    this.saveClassSlots(classId, (current.slots || []).filter((s) => s.id !== slotId));
  }

  clearClass(classId: string): void {
    this.saveClassSlots(classId, []);
  }

  getByClassWithNames(classId: string) {
    const tt = this.getByClassId(classId);
    const klass = this.db.classes.find((c) => c.id === classId);
    const subjectById = Object.fromEntries(this.db.subjects.map((s) => [s.id, s]));
    return {
      class: klass,
      slots: (tt.slots || [])
        .map((slot) => ({
          ...slot,
          subjectName: subjectById[slot.subjectId]?.name || slot.subjectId,
        }))
        .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start)),
    };
  }

  getByTeacherId(teacherId: string): { slots: any[] } {
    const teacher = this.db.teachers.find((t) => t.id === teacherId);
    if (!teacher) return { slots: [] };
    const teacherClasses = this.db.classes.filter((c) => c.teacherId === teacherId);
    const classById = Object.fromEntries(teacherClasses.map((c) => [c.id, c]));
    const subjectById = Object.fromEntries(this.db.subjects.map((s) => [s.id, s]));
    const assignedSubjects = new Set(
      this.db.assignments.filter((a) => a.teacherId === teacherId).map((a) => a.subjectId),
    );
    const subjectIds = new Set([...(teacher.subjectIds || []), ...assignedSubjects]);

    const slots: any[] = [];
    for (const tt of this.db.timetable) {
      const klass = classById[tt.classId];
      if (!klass) continue;
      for (const slot of tt.slots || []) {
        if (!subjectIds.has(slot.subjectId)) continue;
        slots.push({
          ...slot,
          classId: tt.classId,
          className: klass.name,
          subjectName: subjectById[slot.subjectId]?.name || slot.subjectId,
        });
      }
    }
    slots.sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));
    return { slots };
  }
}