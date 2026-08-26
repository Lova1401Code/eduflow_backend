import { Injectable, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import {
  seedUsers, seedStudents, seedTeachers, seedClasses, seedSubjects,
  seedGrades, seedAbsences, seedParents, seedPayments, seedAcademicConfig,
  UserRecord, StudentRecord, TeacherRecord, ClassRecord, SubjectRecord,
  GradeRecord, AbsenceRecord, ParentRecord, PaymentRecord, AcademicConfigRecord,
} from './seed-data';

export interface SeedData {
  users: UserRecord[];
  students: StudentRecord[];
  teachers: TeacherRecord[];
  classes: ClassRecord[];
  subjects: SubjectRecord[];
  grades: GradeRecord[];
  absences: AbsenceRecord[];
  parents: ParentRecord[];
  payments: PaymentRecord[];
  academicConfig: AcademicConfigRecord;
}

function deepClone<T>(o: T): T {
  return JSON.parse(JSON.stringify(o));
}

@Injectable()
export class MockDatabaseService implements OnModuleInit {
  private data!: SeedData;

  async onModuleInit() {
    await this.reset();
  }

  async reset(): Promise<void> {
    const users = deepClone(seedUsers).map((u) => ({
      ...u,
      password: bcrypt.hashSync(u.password || '123456', 10),
    }));

    const students = deepClone(seedStudents).map((s) => ({
      ...s,
      linkCode: s.linkCode || `EF-${s.matricule}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    }));

    const grades = deepClone(seedGrades).map((g) => {
      const periodId = this.derivePeriodId(g.date);
      return { ...g, periodId };
    });

    const absences = deepClone(seedAbsences).map((a) => ({
      ...a,
      justificationStatus: a.justificationStatus || (a.justified ? 'approved' : 'none'),
      attachment: a.attachment ?? null,
      attachmentName: a.attachmentName ?? null,
    }));

    this.data = {
      users,
      students,
      teachers: deepClone(seedTeachers),
      classes: deepClone(seedClasses),
      subjects: deepClone(seedSubjects),
      grades,
      absences,
      parents: deepClone(seedParents),
      payments: deepClone(seedPayments),
      academicConfig: deepClone(seedAcademicConfig),
    };
  }

  private derivePeriodId(date: string): string {
    const cfg = seedAcademicConfig;
    for (const p of cfg.periods) {
      if (date >= p.start && date <= p.end) return p.id;
    }
    return '';
  }

  get users() { return this.data.users; }
  get students() { return this.data.students; }
  get teachers() { return this.data.teachers; }
  get classes() { return this.data.classes; }
  get subjects() { return this.data.subjects; }
  get grades() { return this.data.grades; }
  get absences() { return this.data.absences; }
  get parents() { return this.data.parents; }
  get payments() { return this.data.payments; }
  get academicConfig() { return this.data.academicConfig; }

  snapshot(): SeedData {
    return this.data;
  }
}