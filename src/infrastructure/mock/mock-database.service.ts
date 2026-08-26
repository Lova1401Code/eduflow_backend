import { Injectable, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import {
  seedUsers, seedStudents, seedTeachers, seedClasses, seedSubjects,
  seedGrades, seedAbsences, seedParents, seedPayments, seedAcademicConfig,
  seedTimetable, seedAssignments, seedConversations, seedMessages,
  seedHomeworks, seedHomeworkSubmissions, seedDisciplines, seedNews,
  seedNotifications, seedAdmissionRequests, seedExamResults,
  seedDashboardStats, seedOutbox, seedSchool, seedDirector, seedAbout,
  seedWhyChoose, seedLevels, seedSeries, seedEvents, seedInfrastructures,
  seedAdministration, seedPartners, seedOrgChart, seedAdmissions,
  seedSchoolLife, seedResults, seedCalendar, seedFaq, seedDownloads,
  seedTestimonials, seedGallery, seedTeam, seedPublicStats, seedFormations,
  UserRecord, StudentRecord, TeacherRecord, ClassRecord, SubjectRecord,
  GradeRecord, AbsenceRecord, ParentRecord, PaymentRecord, AcademicConfigRecord,
  TimetableRecord, AssignmentRecord, ConversationRecord, MessageRecord,
  HomeworkRecord, HomeworkSubmissionRecord, DisciplineRecord, NewsRecord,
  NotificationRecord, AdmissionRequestRecord, ExamResultRecord,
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
      timetable: deepClone(seedTimetable),
      assignments: deepClone(seedAssignments),
      conversations: deepClone(seedConversations),
      messages: deepClone(seedMessages),
      homeworks: deepClone(seedHomeworks),
      homeworkSubmissions: deepClone(seedHomeworkSubmissions),
      disciplines: deepClone(seedDisciplines),
      news: deepClone(seedNews),
      notifications: deepClone(seedNotifications),
      admissionRequests: deepClone(seedAdmissionRequests),
      examResults: deepClone(seedExamResults),
      dashboardStats: deepClone(seedDashboardStats),
      outbox: deepClone(seedOutbox),
      school: deepClone(seedSchool),
      director: deepClone(seedDirector),
      about: deepClone(seedAbout),
      whyChoose: deepClone(seedWhyChoose),
      levels: deepClone(seedLevels),
      series: deepClone(seedSeries),
      events: deepClone(seedEvents),
      infrastructures: deepClone(seedInfrastructures),
      administration: deepClone(seedAdministration),
      partners: deepClone(seedPartners),
      orgChart: deepClone(seedOrgChart),
      admissions: deepClone(seedAdmissions),
      schoolLife: deepClone(seedSchoolLife),
      results: deepClone(seedResults),
      calendar: deepClone(seedCalendar),
      faq: deepClone(seedFaq),
      downloads: deepClone(seedDownloads),
      testimonials: deepClone(seedTestimonials),
      gallery: deepClone(seedGallery),
      team: deepClone(seedTeam),
      publicStats: deepClone(seedPublicStats),
      formations: deepClone(seedFormations),
    };
  }

  private derivePeriodId(date: string): string {
    const cfg = seedAcademicConfig;
    for (const p of cfg.periods) {
      if (date >= p.start && date <= p.end) return p.id;
    }
    return '';
  }

  // Phase 1 getters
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

  // Phase 2 getters
  get timetable() { return this.data.timetable; }
  get assignments() { return this.data.assignments; }
  get conversations() { return this.data.conversations; }
  get messages() { return this.data.messages; }
  get homeworks() { return this.data.homeworks; }
  get homeworkSubmissions() { return this.data.homeworkSubmissions; }
  get disciplines() { return this.data.disciplines; }
  get news() { return this.data.news; }
  get notifications() { return this.data.notifications; }
  get admissionRequests() { return this.data.admissionRequests; }
  get examResults() { return this.data.examResults; }
  get dashboardStats() { return this.data.dashboardStats; }
  get outbox() { return this.data.outbox; }
  get school() { return this.data.school; }
  get director() { return this.data.director; }
  get about() { return this.data.about; }
  get whyChoose() { return this.data.whyChoose; }
  get levels() { return this.data.levels; }
  get series() { return this.data.series; }
  get events() { return this.data.events; }
  get infrastructures() { return this.data.infrastructures; }
  get administration() { return this.data.administration; }
  get partners() { return this.data.partners; }
  get orgChart() { return this.data.orgChart; }
  get admissions() { return this.data.admissions; }
  get schoolLife() { return this.data.schoolLife; }
  get results() { return this.data.results; }
  get calendar() { return this.data.calendar; }
  get faq() { return this.data.faq; }
  get downloads() { return this.data.downloads; }
  get testimonials() { return this.data.testimonials; }
  get gallery() { return this.data.gallery; }
  get team() { return this.data.team; }
  get publicStats() { return this.data.publicStats; }
  get formations() { return this.data.formations; }

  snapshot(): SeedData {
    return this.data;
  }
}