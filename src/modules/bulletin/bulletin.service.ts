import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';

function calculateSubjectAverage(grades: { score: number; coefficient: number }[]): number | null {
  if (!grades?.length) return null;
  const totalWeight = grades.reduce((sum, g) => sum + Number(g.coefficient || 1), 0);
  if (totalWeight === 0) return null;
  const weighted = grades.reduce((sum, g) => sum + Number(g.score) * Number(g.coefficient || 1), 0);
  return Math.round((weighted / totalWeight) * 100) / 100;
}

function calculateTypeAverages(grades: { score: number; coefficient: number; type: string }[]) {
  const types = ['devoir', 'interrogation', 'examen'];
  const result: Record<string, { average: number | null; count: number }> = {};
  for (const type of types) {
    const filtered = grades.filter((g) => g.type === type);
    result[type] = { average: calculateSubjectAverage(filtered), count: filtered.length };
  }
  return result;
}

function calculateGeneralAverage(
  subjectAverages: { subjectId: string; average: number | null }[],
  subjects: { id: string; coefficient: number }[],
): number | null {
  if (!subjectAverages?.length || !subjects?.length) return null;
  let totalWeight = 0;
  let weighted = 0;
  for (const { subjectId, average } of subjectAverages) {
    if (average === null || average === undefined) continue;
    const subject = subjects.find((s) => s.id === subjectId);
    const coef = Number(subject?.coefficient || 1);
    totalWeight += coef;
    weighted += average * coef;
  }
  if (totalWeight === 0) return null;
  return Math.round((weighted / totalWeight) * 100) / 100;
}

function getMention(average: number | null, mentions: { min: number; label: string }[]): string {
  if (average === null || average === undefined || Number.isNaN(Number(average))) return '—';
  const sorted = [...mentions].sort((a, b) => b.min - a.min);
  const found = sorted.find((m) => average >= m.min);
  return found?.label || '—';
}

function filterGradesByPeriod(grades: any[], period: { start?: string; end?: string }): any[] {
  if (!period?.start || !period?.end) return grades;
  return grades.filter((g) => g.date >= (period.start as string) && g.date <= (period.end as string));
}

@Injectable()
export class BulletinService {
  constructor(private readonly db: MockDatabaseService) {}

  getConfig() {
    return this.db.academicConfig;
  }

  getPeriods() {
    return this.db.academicConfig.periods || [];
  }

  getBulletin(studentId: string, periodId: string) {
    const student = this.db.students.find((s) => s.id === studentId);
    if (!student) throw new NotFoundError('Élève introuvable');

    const config = this.db.academicConfig;
    const period = (config.periods || []).find((p) => p.id === periodId);
    if (!period) throw new NotFoundError('Période introuvable');

    const klass = this.db.classes.find((c) => c.id === student.classId);
    const subjects = this.db.subjects;
    const allGrades = this.db.grades.filter((g) => g.studentId === studentId);
    const periodGrades = filterGradesByPeriod(allGrades, period);

    // Group by subject
    const bySubject: Record<string, typeof periodGrades> = {};
    for (const grade of periodGrades) {
      if (!bySubject[grade.subjectId]) bySubject[grade.subjectId] = [];
      bySubject[grade.subjectId].push(grade);
    }

    const subjectAverages = Object.entries(bySubject).map(([subjectId, list]) => {
      const subject = subjects.find((s) => s.id === subjectId);
      return {
        subjectId,
        subjectName: subject?.name || '—',
        coefficient: subject?.coefficient || 1,
        average: calculateSubjectAverage(list),
        gradesCount: list.length,
        typeAverages: calculateTypeAverages(list),
      };
    });

    subjectAverages.sort((a, b) => a.subjectName.localeCompare(b.subjectName, 'fr'));

    const generalAverage = calculateGeneralAverage(subjectAverages, subjects);
    const mention = getMention(generalAverage, config.mentions);

    return {
      schoolName: config.schoolName,
      yearLabel: config.yearLabel,
      periodMode: config.periodMode,
      period,
      student,
      class: klass,
      rows: subjectAverages,
      generalAverage,
      mention,
      gradesCount: periodGrades.length,
    };
  }
}