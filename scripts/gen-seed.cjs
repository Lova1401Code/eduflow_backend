const fs = require('fs');
const path = require('path');

const mockDir = 'D:/side-project/eduflow/src/mock';
const outFile = path.join(__dirname, '..', 'src/infrastructure/mock/seed-data.ts');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(mockDir, name + '.json'), 'utf8'));
}

const users = readJson('users');
const students = readJson('students');
const teachers = readJson('teachers');
const classes = readJson('classes');
const subjects = readJson('subjects');
const grades = readJson('grades');
const absences = readJson('absences');
const parents = readJson('parents');
const payments = readJson('payments');
const academicConfig = readJson('academic-config');

function s(v) { return JSON.stringify(v, null, 2); }

const content = `/* AUTO-GENERATED from eduflow/src/mock/*.json - do not edit manually */

export type Role = 'super_admin' | 'admin' | 'teacher' | 'parent' | 'student';

export interface UserRecord {
  id: string; email: string; password: string; role: Role;
  firstName: string; lastName: string; name: string;
  avatar: string; phone: string;
  teacherId: string | null;
  studentId?: string;
  studentIds?: string[];
  mustChangePassword?: boolean;
}

export interface StudentRecord {
  id: string; matricule: string; firstName: string; lastName: string;
  gender: string; classId: string; phone: string; email: string;
  photo: string; status: string; birthDate: string; address: string;
  enrolledAt: string; linkCode?: string;
}

export interface TeacherRecord {
  id: string; firstName: string; lastName: string; gender: string;
  email: string; phone: string; subjectIds: string[];
  photo: string; bio: string; hireDate: string;
}

export interface ClassRecord {
  id: string; name: string; level: string; room: string;
  teacherId: string | null; capacity: number; studentCount: number;
}

export interface SubjectRecord {
  id: string; name: string; code: string; coefficient: number; description: string;
}

export interface GradeRecord {
  id: string; studentId: string; classId: string; subjectId: string;
  teacherId: string; type: string; score: number; coefficient: number;
  date: string; comment: string; periodId?: string;
}

export interface AbsenceRecord {
  id: string; studentId: string; classId: string; subjectId: string;
  teacherId: string; date: string; startTime: string; endTime: string;
  status: string; justified: boolean; justification: string | null;
  justificationStatus?: string; attachment?: string | null;
  attachmentName?: string | null; note: string; createdAt: string;
}

export interface ParentRecord {
  id: string; firstName: string; lastName: string; gender: string;
  phone: string; email: string; photo: string; address: string;
  occupation: string; studentIds: string[]; userId?: string;
}

export interface PaymentRecord {
  id: string; reference: string; studentId: string; classId: string;
  periodId: string; periodLabel: string; amount: number;
  method: string; status: string; date: string; note: string;
  transactionRef?: string | null; operator?: string | null;
  phone?: string | null; reconciled?: boolean;
  reconciledAt?: string | null; reconciledBy?: string | null;
  type?: string;
}

export interface AcademicConfigRecord {
  periodMode: string; yearLabel: string; schoolName: string;
  tuition: Record<string, number>; fees: Record<string, number>;
  mentions: { min: number; label: string }[];
  periods: { id: string; label: string; start: string; end: string }[];
}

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

export const seedUsers: UserRecord[] = ${s(users)};

export const seedStudents: StudentRecord[] = ${s(students)};

export const seedTeachers: TeacherRecord[] = ${s(teachers)};

export const seedClasses: ClassRecord[] = ${s(classes)};

export const seedSubjects: SubjectRecord[] = ${s(subjects)};

export const seedGrades: GradeRecord[] = ${s(grades)};

export const seedAbsences: AbsenceRecord[] = ${s(absences)};

export const seedParents: ParentRecord[] = ${s(parents)};

export const seedPayments: PaymentRecord[] = ${s(payments)};

export const seedAcademicConfig: AcademicConfigRecord = ${s(academicConfig)};
`;

fs.writeFileSync(outFile, content, 'utf8');
console.log('Written: ' + outFile);
console.log('Lines: ' + content.split('\n').length);