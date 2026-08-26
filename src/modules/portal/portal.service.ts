import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';

function averageScore(grades: { score: number }[]): number | null {
  if (!grades.length) return null;
  const total = grades.reduce((sum, g) => sum + Number(g.score), 0);
  return Number((total / grades.length).toFixed(2));
}

@Injectable()
export class PortalService {
  constructor(private readonly db: MockDatabaseService) {}

  getChildren(studentIds: string[]) {
    return this.db.students.filter((s) => studentIds.includes(s.id));
  }

  getChildGrades(studentId: string) {
    const grades = this.db.grades.filter((g) => g.studentId === studentId);
    const byId = Object.fromEntries(this.db.subjects.map((s) => [s.id, s]));
    return grades
      .map((g) => ({ ...g, subjectName: byId[g.subjectId]?.name || g.subjectId }))
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  getChildAbsences(studentId: string) {
    const absences = this.db.absences.filter((a) => a.studentId === studentId);
    const subjectMap = Object.fromEntries(this.db.subjects.map((s) => [s.id, s.name]));
    return absences.map((a) => ({ ...a, subjectName: subjectMap[a.subjectId] || null }));
  }

  getParentDashboard(studentIds: string[]) {
    const children = this.getChildren(studentIds);
    const absences = this.db.absences.filter((a) => studentIds.includes(a.studentId));
    const gradeLists = studentIds.map((id) => this.db.grades.filter((g) => g.studentId === id));
    const allGrades = gradeLists.flat();
    return {
      children,
      childrenCount: children.length,
      recentAbsences: absences.slice(0, 5),
      absencesCount: absences.length,
      average: averageScore(allGrades),
      gradesCount: allGrades.length,
    };
  }

  getStudentContext(studentId: string) {
    const student = this.db.students.find((s) => s.id === studentId);
    if (!student) throw new NotFoundError('Élève introuvable');
    const klass = this.db.classes.find((c) => c.id === student.classId);
    const grades = this.db.grades.filter((g) => g.studentId === studentId);
    const absences = this.db.absences.filter((a) => a.studentId === studentId);
    const timetable = this.db.timetable.find((t) => t.classId === student.classId);
    const byId = Object.fromEntries(this.db.subjects.map((s) => [s.id, s]));
    const enrichedGrades = grades
      .map((g) => ({ ...g, subjectName: byId[g.subjectId]?.name || g.subjectId }))
      .sort((a, b) => b.date.localeCompare(a.date));
    const slots = (timetable?.slots || []).map((slot) => ({
      ...slot,
      subjectName: byId[slot.subjectId]?.name || slot.subjectId,
    }));
    return {
      student,
      class: klass,
      grades: enrichedGrades,
      absences,
      average: averageScore(grades),
      slots,
    };
  }

  getStudentSchedule(studentId: string) {
    const ctx = this.getStudentContext(studentId);
    return { class: ctx.class, slots: ctx.slots };
  }
}