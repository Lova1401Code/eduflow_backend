const fs = require('fs');
const path = require('path');

const mockDir = 'D:/side-project/eduflow/src/mock';
const outFile = path.join(__dirname, '..', 'src/infrastructure/mock/seed-data.ts');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(mockDir, name + '.json'), 'utf8'));
}

// Phase 1 collections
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

// Phase 2 collections
const timetable = readJson('timetable');
const assignments = readJson('assignments');
const conversations = readJson('conversations');
const messages = readJson('messages');
const homeworks = readJson('homeworks');
const homeworkSubmissions = readJson('homework-submissions');
const disciplines = readJson('disciplines');
const news = readJson('news');
const notifications = readJson('notifications');
const admissionRequests = readJson('admission-requests');
const examResults = readJson('exam-results');
const dashboardStats = readJson('dashboard-stats');
const school = readJson('school');
const director = readJson('director');
const about = readJson('about');
const whyChoose = readJson('why-choose');
const levels = readJson('levels');
const series = readJson('series');
const events = readJson('events');
const infrastructures = readJson('infrastructures');
const administration = readJson('administration');
const partners = readJson('partners');
const orgChart = readJson('org-chart');
const admissions = readJson('admissions');
const schoolLife = readJson('school-life');
const results = readJson('results');
const calendar = readJson('calendar');
const faq = readJson('faq');
const downloads = readJson('downloads');
const testimonials = readJson('testimonials');
const gallery = readJson('gallery');
const team = readJson('team');
const publicStats = readJson('public-stats');
const formations = readJson('formations');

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

export interface TimetableSlotRecord {
  id: string; day: number; start: string; end: string; subjectId: string; room: string;
}
export interface TimetableRecord {
  classId: string; slots: TimetableSlotRecord[];
}

export interface AssignmentRecord {
  id: string; teacherId: string; classId: string; subjectId: string;
  isResponsible: boolean; createdAt: string;
}

export interface ConversationRecord {
  id: string; participantIds: string[]; participantRoles: string[];
  studentId: string | null; subject: string; updatedAt: string;
}

export interface MessageRecord {
  id: string; conversationId: string; senderId: string;
  senderRole: string; body: string; createdAt: string;
}

export interface HomeworkRecord {
  id: string; teacherId: string; classId: string; subjectId: string;
  title: string; description: string; dueDate: string;
  hasFile: boolean; fileName: string | null; fileDataUrl: string | null;
  createdAt: string;
}

export interface HomeworkSubmissionRecord {
  id: string; homeworkId: string; studentId: string;
  note: string; fileName: string | null; fileDataUrl: string | null;
  createdAt: string;
}

export interface DisciplineRecord {
  id: string; title: string; category: string; target: string;
  date: string; author: string; published: boolean; description: string;
}

export interface NewsRecord {
  id: string; slug: string; title: string; excerpt: string;
  content: string; category: string; date: string; image: string; author: string;
}

export interface NotificationRecord {
  id: string; title: string; message: string; role: string;
  link: string; read: boolean; type: string;
  studentIds?: string[]; createdAt: string;
}

export interface AdmissionRequestRecord {
  id: string; firstName: string; lastName: string; gender: string;
  birthDate: string; phone: string; email: string; parentName: string;
  levelRequested: string; exam: string; year: string;
  status: string; notes: string; createdAt: string; updatedAt?: string;
}

export interface ExamResultRecord {
  id: string; exam: string; year: string; rate: string;
  mentions: string; published: boolean;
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
  timetable: TimetableRecord[];
  assignments: AssignmentRecord[];
  conversations: ConversationRecord[];
  messages: MessageRecord[];
  homeworks: HomeworkRecord[];
  homeworkSubmissions: HomeworkSubmissionRecord[];
  disciplines: DisciplineRecord[];
  news: NewsRecord[];
  notifications: NotificationRecord[];
  admissionRequests: AdmissionRequestRecord[];
  examResults: ExamResultRecord[];
  dashboardStats: any;
  outbox: any[];
  school: any;
  director: any;
  about: any;
  whyChoose: any[];
  levels: any[];
  series: any[];
  events: any[];
  infrastructures: any[];
  administration: any[];
  partners: any[];
  orgChart: any;
  admissions: any;
  schoolLife: any;
  results: any;
  calendar: any;
  faq: any[];
  downloads: any[];
  testimonials: any[];
  gallery: any[];
  team: any[];
  publicStats: any;
  formations: any[];
}

// Phase 1 exports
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

// Phase 2 exports
export const seedTimetable: TimetableRecord[] = ${s(timetable)};
export const seedAssignments: AssignmentRecord[] = ${s(assignments)};
export const seedConversations: ConversationRecord[] = ${s(conversations)};
export const seedMessages: MessageRecord[] = ${s(messages)};
export const seedHomeworks: HomeworkRecord[] = ${s(homeworks)};
export const seedHomeworkSubmissions: HomeworkSubmissionRecord[] = ${s(homeworkSubmissions)};
export const seedDisciplines: DisciplineRecord[] = ${s(disciplines)};
export const seedNews: NewsRecord[] = ${s(news)};
export const seedNotifications: NotificationRecord[] = ${s(notifications)};
export const seedAdmissionRequests: AdmissionRequestRecord[] = ${s(admissionRequests)};
export const seedExamResults: ExamResultRecord[] = ${s(examResults)};
export const seedDashboardStats: any = ${s(dashboardStats)};
export const seedOutbox: any[] = [];
export const seedSchool: any = ${s(school)};
export const seedDirector: any = ${s(director)};
export const seedAbout: any = ${s(about)};
export const seedWhyChoose: any[] = ${s(whyChoose)};
export const seedLevels: any[] = ${s(levels)};
export const seedSeries: any[] = ${s(series)};
export const seedEvents: any[] = ${s(events)};
export const seedInfrastructures: any[] = ${s(infrastructures)};
export const seedAdministration: any[] = ${s(administration)};
export const seedPartners: any[] = ${s(partners)};
export const seedOrgChart: any = ${s(orgChart)};
export const seedAdmissions: any = ${s(admissions)};
export const seedSchoolLife: any = ${s(schoolLife)};
export const seedResults: any = ${s(results)};
export const seedCalendar: any = ${s(calendar)};
export const seedFaq: any[] = ${s(faq)};
export const seedDownloads: any[] = ${s(downloads)};
export const seedTestimonials: any[] = ${s(testimonials)};
export const seedGallery: any[] = ${s(gallery)};
export const seedTeam: any[] = ${s(team)};
export const seedPublicStats: any = ${s(publicStats)};
export const seedFormations: any[] = ${s(formations)};
`;

fs.writeFileSync(outFile, content, 'utf8');
console.log('Written: ' + outFile);
console.log('Lines: ' + content.split('\n').length);