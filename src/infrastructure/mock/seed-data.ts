/* AUTO-GENERATED from eduflow/src/mock/*.json - do not edit manually */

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
export const seedUsers: UserRecord[] = [
  {
    "id": "usr-001",
    "email": "admin@eduflow.com",
    "password": "123456",
    "role": "admin",
    "firstName": "Marie",
    "lastName": "Andriana",
    "name": "Marie Andriana",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "phone": "+261 34 11 222 33",
    "teacherId": null
  },
  {
    "id": "usr-002",
    "email": "teacher@eduflow.com",
    "password": "123456",
    "role": "teacher",
    "firstName": "Jean",
    "lastName": "Rakoto",
    "name": "Jean Rakoto",
    "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    "phone": "+261 34 22 333 44",
    "teacherId": "tch-001"
  },
  {
    "id": "usr-003",
    "email": "superadmin@eduflow.com",
    "password": "123456",
    "role": "super_admin",
    "firstName": "Admin",
    "lastName": "EduFlow",
    "name": "Admin EduFlow",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "phone": "+261 34 00 111 22",
    "teacherId": null
  },
  {
    "id": "usr-004",
    "email": "parent@eduflow.com",
    "password": "123456",
    "role": "parent",
    "firstName": "Soa",
    "lastName": "Rakoto",
    "name": "Soa Rakoto",
    "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    "phone": "+261 34 55 666 77",
    "teacherId": null,
    "studentIds": [
      "stu-001",
      "stu-002"
    ]
  },
  {
    "id": "usr-005",
    "email": "student@eduflow.com",
    "password": "123456",
    "role": "student",
    "firstName": "Hery",
    "lastName": "Rakoto",
    "name": "Hery Rakoto",
    "avatar": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "phone": "+261 34 67 131 69",
    "teacherId": null,
    "studentId": "stu-001"
  }
];
export const seedStudents: StudentRecord[] = [
  {
    "id": "stu-001",
    "matricule": "EF-2026-001",
    "firstName": "Hery",
    "lastName": "Rakoto",
    "gender": "M",
    "classId": "cls-001",
    "phone": "+261 34 67 131 69",
    "email": "hery.rakoto0@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2005-01-01",
    "address": "10 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-01-01"
  },
  {
    "id": "stu-002",
    "matricule": "EF-2026-002",
    "firstName": "Voahirana",
    "lastName": "Razafy",
    "gender": "F",
    "classId": "cls-002",
    "phone": "+261 34 80 870 40",
    "email": "voahirana.razafy1@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2006-02-02",
    "address": "11 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-02-01"
  },
  {
    "id": "stu-003",
    "matricule": "EF-2026-003",
    "firstName": "Rija",
    "lastName": "Andriana",
    "gender": "M",
    "classId": "cls-003",
    "phone": "+261 34 84 410 78",
    "email": "rija.andriana2@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2007-03-03",
    "address": "12 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-03-01"
  },
  {
    "id": "stu-004",
    "matricule": "EF-2026-004",
    "firstName": "Marie",
    "lastName": "Ramanantsoa",
    "gender": "F",
    "classId": "cls-004",
    "phone": "+261 34 59 155 73",
    "email": "marie.ramanantsoa3@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2008-04-04",
    "address": "13 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-04-01"
  },
  {
    "id": "stu-005",
    "matricule": "EF-2026-005",
    "firstName": "Jean",
    "lastName": "Ravelo",
    "gender": "M",
    "classId": "cls-005",
    "phone": "+261 34 17 128 30",
    "email": "jean.ravelo4@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2009-05-05",
    "address": "14 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-05-01"
  },
  {
    "id": "stu-006",
    "matricule": "EF-2026-006",
    "firstName": "Emma",
    "lastName": "Dupont",
    "gender": "F",
    "classId": "cls-006",
    "phone": "+261 34 52 245 03",
    "email": "emma.dupont5@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2010-06-06",
    "address": "15 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-06-01"
  },
  {
    "id": "stu-007",
    "matricule": "EF-2026-007",
    "firstName": "Lucas",
    "lastName": "Martin",
    "gender": "M",
    "classId": "cls-007",
    "phone": "+261 34 59 398 98",
    "email": "lucas.martin6@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2011-07-07",
    "address": "16 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-07-01"
  },
  {
    "id": "stu-008",
    "matricule": "EF-2026-008",
    "firstName": "Claire",
    "lastName": "Rasolofo",
    "gender": "F",
    "classId": "cls-001",
    "phone": "+261 34 85 399 79",
    "email": "claire.rasolofo7@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2012-08-08",
    "address": "17 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-08-01"
  },
  {
    "id": "stu-009",
    "matricule": "EF-2026-009",
    "firstName": "Paul",
    "lastName": "Randriam",
    "gender": "M",
    "classId": "cls-002",
    "phone": "+261 34 63 098 02",
    "email": "paul.randriam8@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2005-09-09",
    "address": "18 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-09-01"
  },
  {
    "id": "stu-010",
    "matricule": "EF-2026-010",
    "firstName": "Hasina",
    "lastName": "Rajaonarison",
    "gender": "F",
    "classId": "cls-003",
    "phone": "+261 34 35 291 46",
    "email": "hasina.rajaonarison9@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2006-10-10",
    "address": "19 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-01-01"
  },
  {
    "id": "stu-011",
    "matricule": "EF-2026-011",
    "firstName": "Kevin",
    "lastName": "Bernard",
    "gender": "M",
    "classId": "cls-004",
    "phone": "+261 34 67 226 74",
    "email": "kevin.bernard10@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2007-11-11",
    "address": "20 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-02-01"
  },
  {
    "id": "stu-012",
    "matricule": "EF-2026-012",
    "firstName": "Aina",
    "lastName": "Moreau",
    "gender": "F",
    "classId": "cls-005",
    "phone": "+261 34 35 803 88",
    "email": "aina.moreau11@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2008-12-12",
    "address": "21 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-03-01"
  },
  {
    "id": "stu-013",
    "matricule": "EF-2026-013",
    "firstName": "Faly",
    "lastName": "Rakotomalala",
    "gender": "M",
    "classId": "cls-006",
    "phone": "+261 34 29 328 00",
    "email": "faly.rakotomalala12@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2009-01-13",
    "address": "22 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-04-01"
  },
  {
    "id": "stu-014",
    "matricule": "EF-2026-014",
    "firstName": "Rova",
    "lastName": "Andriamampianina",
    "gender": "F",
    "classId": "cls-007",
    "phone": "+261 34 21 208 50",
    "email": "rova.andriamampianina13@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2010-02-14",
    "address": "23 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-05-01"
  },
  {
    "id": "stu-015",
    "matricule": "EF-2026-015",
    "firstName": "Eric",
    "lastName": "Ratsimba",
    "gender": "M",
    "classId": "cls-001",
    "phone": "+261 34 35 016 02",
    "email": "eric.ratsimba14@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2011-03-15",
    "address": "24 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-06-01"
  },
  {
    "id": "stu-016",
    "matricule": "EF-2026-016",
    "firstName": "Mialy",
    "lastName": "Rakoto",
    "gender": "F",
    "classId": "cls-002",
    "phone": "+261 34 95 133 78",
    "email": "mialy.rakoto15@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2012-04-16",
    "address": "25 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-07-01"
  },
  {
    "id": "stu-017",
    "matricule": "EF-2026-017",
    "firstName": "Tojo",
    "lastName": "Razafy",
    "gender": "M",
    "classId": "cls-003",
    "phone": "+261 34 98 300 35",
    "email": "tojo.razafy16@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2005-05-17",
    "address": "26 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-08-01"
  },
  {
    "id": "stu-018",
    "matricule": "EF-2026-018",
    "firstName": "Sarobidy",
    "lastName": "Andriana",
    "gender": "F",
    "classId": "cls-004",
    "phone": "+261 34 63 208 39",
    "email": "sarobidy.andriana17@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2006-06-18",
    "address": "27 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-09-01"
  },
  {
    "id": "stu-019",
    "matricule": "EF-2026-019",
    "firstName": "Andry",
    "lastName": "Ramanantsoa",
    "gender": "M",
    "classId": "cls-005",
    "phone": "+261 34 44 745 82",
    "email": "andry.ramanantsoa18@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2007-07-19",
    "address": "28 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-01-01"
  },
  {
    "id": "stu-020",
    "matricule": "EF-2026-020",
    "firstName": "Sophie",
    "lastName": "Ravelo",
    "gender": "F",
    "classId": "cls-006",
    "phone": "+261 34 38 430 89",
    "email": "sophie.ravelo19@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2008-08-20",
    "address": "29 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-02-01"
  },
  {
    "id": "stu-021",
    "matricule": "EF-2026-021",
    "firstName": "Marc",
    "lastName": "Dupont",
    "gender": "M",
    "classId": "cls-007",
    "phone": "+261 34 70 579 54",
    "email": "marc.dupont20@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2009-09-21",
    "address": "30 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-03-01"
  },
  {
    "id": "stu-022",
    "matricule": "EF-2026-022",
    "firstName": "Julie",
    "lastName": "Martin",
    "gender": "F",
    "classId": "cls-001",
    "phone": "+261 34 56 356 95",
    "email": "julie.martin21@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2010-10-22",
    "address": "31 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-04-01"
  },
  {
    "id": "stu-023",
    "matricule": "EF-2026-023",
    "firstName": "Thomas",
    "lastName": "Rasolofo",
    "gender": "M",
    "classId": "cls-002",
    "phone": "+261 34 81 574 14",
    "email": "thomas.rasolofo22@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2011-11-23",
    "address": "32 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-05-01"
  },
  {
    "id": "stu-024",
    "matricule": "EF-2026-024",
    "firstName": "Nomena",
    "lastName": "Randriam",
    "gender": "F",
    "classId": "cls-003",
    "phone": "+261 34 34 659 79",
    "email": "nomena.randriam23@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2012-12-24",
    "address": "33 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-06-01"
  },
  {
    "id": "stu-025",
    "matricule": "EF-2026-025",
    "firstName": "David",
    "lastName": "Rajaonarison",
    "gender": "M",
    "classId": "cls-004",
    "phone": "+261 34 56 041 95",
    "email": "david.rajaonarison24@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2005-01-25",
    "address": "34 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-07-01"
  },
  {
    "id": "stu-026",
    "matricule": "EF-2026-026",
    "firstName": "Lala",
    "lastName": "Bernard",
    "gender": "F",
    "classId": "cls-005",
    "phone": "+261 34 22 886 84",
    "email": "lala.bernard25@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2006-02-26",
    "address": "35 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-08-01"
  },
  {
    "id": "stu-027",
    "matricule": "EF-2026-027",
    "firstName": "Nirina",
    "lastName": "Moreau",
    "gender": "M",
    "classId": "cls-006",
    "phone": "+261 34 97 247 56",
    "email": "nirina.moreau26@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2007-03-27",
    "address": "36 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-09-01"
  },
  {
    "id": "stu-028",
    "matricule": "EF-2026-028",
    "firstName": "Fanja",
    "lastName": "Rakotomalala",
    "gender": "F",
    "classId": "cls-007",
    "phone": "+261 34 94 509 18",
    "email": "fanja.rakotomalala27@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2008-04-28",
    "address": "37 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-01-01"
  },
  {
    "id": "stu-029",
    "matricule": "EF-2026-029",
    "firstName": "Mamy",
    "lastName": "Andriamampianina",
    "gender": "M",
    "classId": "cls-001",
    "phone": "+261 34 19 348 28",
    "email": "mamy.andriamampianina28@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2009-05-01",
    "address": "38 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-02-01"
  },
  {
    "id": "stu-030",
    "matricule": "EF-2026-030",
    "firstName": "Léa",
    "lastName": "Ratsimba",
    "gender": "F",
    "classId": "cls-002",
    "phone": "+261 34 99 157 00",
    "email": "la.ratsimba29@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2010-06-02",
    "address": "39 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-03-01"
  },
  {
    "id": "stu-031",
    "matricule": "EF-2026-031",
    "firstName": "Hery",
    "lastName": "Rakoto",
    "gender": "M",
    "classId": "cls-003",
    "phone": "+261 34 94 853 07",
    "email": "hery.rakoto30@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2011-07-03",
    "address": "40 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-04-01"
  },
  {
    "id": "stu-032",
    "matricule": "EF-2026-032",
    "firstName": "Voahirana",
    "lastName": "Razafy",
    "gender": "F",
    "classId": "cls-004",
    "phone": "+261 34 87 917 80",
    "email": "voahirana.razafy31@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2012-08-04",
    "address": "41 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-05-01"
  },
  {
    "id": "stu-033",
    "matricule": "EF-2026-033",
    "firstName": "Rija",
    "lastName": "Andriana",
    "gender": "M",
    "classId": "cls-005",
    "phone": "+261 34 12 191 10",
    "email": "rija.andriana32@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2005-09-05",
    "address": "42 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-06-01"
  },
  {
    "id": "stu-034",
    "matricule": "EF-2026-034",
    "firstName": "Marie",
    "lastName": "Ramanantsoa",
    "gender": "F",
    "classId": "cls-006",
    "phone": "+261 34 95 415 81",
    "email": "marie.ramanantsoa33@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2006-10-06",
    "address": "43 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-07-01"
  },
  {
    "id": "stu-035",
    "matricule": "EF-2026-035",
    "firstName": "Jean",
    "lastName": "Ravelo",
    "gender": "M",
    "classId": "cls-007",
    "phone": "+261 34 88 198 70",
    "email": "jean.ravelo34@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2007-11-07",
    "address": "44 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-08-01"
  },
  {
    "id": "stu-036",
    "matricule": "EF-2026-036",
    "firstName": "Emma",
    "lastName": "Dupont",
    "gender": "F",
    "classId": "cls-001",
    "phone": "+261 34 49 382 43",
    "email": "emma.dupont35@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2008-12-08",
    "address": "45 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-09-01"
  },
  {
    "id": "stu-037",
    "matricule": "EF-2026-037",
    "firstName": "Lucas",
    "lastName": "Martin",
    "gender": "M",
    "classId": "cls-002",
    "phone": "+261 34 28 649 87",
    "email": "lucas.martin36@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2009-01-09",
    "address": "46 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-01-01"
  },
  {
    "id": "stu-038",
    "matricule": "EF-2026-038",
    "firstName": "Claire",
    "lastName": "Rasolofo",
    "gender": "F",
    "classId": "cls-003",
    "phone": "+261 34 81 280 17",
    "email": "claire.rasolofo37@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2010-02-10",
    "address": "47 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-02-01"
  },
  {
    "id": "stu-039",
    "matricule": "EF-2026-039",
    "firstName": "Paul",
    "lastName": "Randriam",
    "gender": "M",
    "classId": "cls-004",
    "phone": "+261 34 95 449 95",
    "email": "paul.randriam38@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2011-03-11",
    "address": "48 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-03-01"
  },
  {
    "id": "stu-040",
    "matricule": "EF-2026-040",
    "firstName": "Hasina",
    "lastName": "Rajaonarison",
    "gender": "F",
    "classId": "cls-005",
    "phone": "+261 34 73 705 80",
    "email": "hasina.rajaonarison39@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2012-04-12",
    "address": "49 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-04-01"
  },
  {
    "id": "stu-041",
    "matricule": "EF-2026-041",
    "firstName": "Kevin",
    "lastName": "Bernard",
    "gender": "M",
    "classId": "cls-006",
    "phone": "+261 34 67 783 32",
    "email": "kevin.bernard40@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2005-05-13",
    "address": "50 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-05-01"
  },
  {
    "id": "stu-042",
    "matricule": "EF-2026-042",
    "firstName": "Aina",
    "lastName": "Moreau",
    "gender": "F",
    "classId": "cls-007",
    "phone": "+261 34 81 094 52",
    "email": "aina.moreau41@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2006-06-14",
    "address": "51 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-06-01"
  },
  {
    "id": "stu-043",
    "matricule": "EF-2026-043",
    "firstName": "Faly",
    "lastName": "Rakotomalala",
    "gender": "M",
    "classId": "cls-001",
    "phone": "+261 34 70 888 52",
    "email": "faly.rakotomalala42@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2007-07-15",
    "address": "52 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-07-01"
  },
  {
    "id": "stu-044",
    "matricule": "EF-2026-044",
    "firstName": "Rova",
    "lastName": "Andriamampianina",
    "gender": "F",
    "classId": "cls-002",
    "phone": "+261 34 52 048 85",
    "email": "rova.andriamampianina43@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2008-08-16",
    "address": "53 Rue de l'Indépendance, Toamasina",
    "enrolledAt": "2025-08-01"
  },
  {
    "id": "stu-045",
    "matricule": "EF-2026-045",
    "firstName": "Eric",
    "lastName": "Ratsimba",
    "gender": "M",
    "classId": "cls-003",
    "phone": "+261 34 36 570 60",
    "email": "eric.ratsimba44@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2009-09-17",
    "address": "54 Rue de l'Indépendance, Fianarantsoa",
    "enrolledAt": "2025-09-01"
  },
  {
    "id": "stu-046",
    "matricule": "EF-2026-046",
    "firstName": "Mialy",
    "lastName": "Rakoto",
    "gender": "F",
    "classId": "cls-004",
    "phone": "+261 34 76 041 90",
    "email": "mialy.rakoto45@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2010-10-18",
    "address": "55 Rue de l'Indépendance, Antsirabe",
    "enrolledAt": "2025-01-01"
  },
  {
    "id": "stu-047",
    "matricule": "EF-2026-047",
    "firstName": "Tojo",
    "lastName": "Razafy",
    "gender": "M",
    "classId": "cls-005",
    "phone": "+261 34 52 683 86",
    "email": "tojo.razafy46@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    "status": "inactif",
    "birthDate": "2011-11-19",
    "address": "56 Rue de l'Indépendance, Mahajanga",
    "enrolledAt": "2025-02-01"
  },
  {
    "id": "stu-048",
    "matricule": "EF-2026-048",
    "firstName": "Sarobidy",
    "lastName": "Andriana",
    "gender": "F",
    "classId": "cls-006",
    "phone": "+261 34 70 583 47",
    "email": "sarobidy.andriana47@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "status": "diplômé",
    "birthDate": "2012-12-20",
    "address": "57 Rue de l'Indépendance, Toliara",
    "enrolledAt": "2025-03-01"
  },
  {
    "id": "stu-049",
    "matricule": "EF-2026-049",
    "firstName": "Andry",
    "lastName": "Ramanantsoa",
    "gender": "M",
    "classId": "cls-007",
    "phone": "+261 34 68 604 09",
    "email": "andry.ramanantsoa48@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2005-01-21",
    "address": "58 Rue de l'Indépendance, Diego-Suarez",
    "enrolledAt": "2025-04-01"
  },
  {
    "id": "stu-050",
    "matricule": "EF-2026-050",
    "firstName": "Sophie",
    "lastName": "Ravelo",
    "gender": "F",
    "classId": "cls-001",
    "phone": "+261 34 93 522 04",
    "email": "sophie.ravelo49@student.eduflow.com",
    "photo": "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=400&q=80",
    "status": "actif",
    "birthDate": "2006-02-22",
    "address": "59 Rue de l'Indépendance, Antananarivo",
    "enrolledAt": "2025-05-01"
  }
];
export const seedTeachers: TeacherRecord[] = [
  {
    "id": "tch-001",
    "firstName": "Jean",
    "lastName": "Rakoto",
    "gender": "F",
    "email": "teacher@eduflow.com",
    "phone": "+261 34 85 300 63",
    "subjectIds": [
      "subj-001",
      "subj-002"
    ],
    "photo": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2010-01-15"
  },
  {
    "id": "tch-002",
    "firstName": "Tojo",
    "lastName": "Rajaonarison",
    "gender": "M",
    "email": "tojo.rajaonarison@eduflow.com",
    "phone": "+261 34 86 230 42",
    "subjectIds": [
      "subj-002",
      "subj-005"
    ],
    "photo": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2011-02-15"
  },
  {
    "id": "tch-003",
    "firstName": "Kevin",
    "lastName": "Ratsimba",
    "gender": "M",
    "email": "kevin.ratsimba@eduflow.com",
    "phone": "+261 34 97 893 90",
    "subjectIds": [
      "subj-003"
    ],
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2012-03-15"
  },
  {
    "id": "tch-004",
    "firstName": "Rova",
    "lastName": "Martin",
    "gender": "F",
    "email": "rova.martin@eduflow.com",
    "phone": "+261 34 98 801 82",
    "subjectIds": [
      "subj-004",
      "subj-007"
    ],
    "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2013-04-15"
  },
  {
    "id": "tch-005",
    "firstName": "Lucas",
    "lastName": "Rakotomalala",
    "gender": "M",
    "email": "lucas.rakotomalala@eduflow.com",
    "phone": "+261 34 71 712 45",
    "subjectIds": [
      "subj-005"
    ],
    "photo": "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2014-05-15"
  },
  {
    "id": "tch-006",
    "firstName": "Rija",
    "lastName": "Moreau",
    "gender": "M",
    "email": "rija.moreau@eduflow.com",
    "phone": "+261 34 45 925 48",
    "subjectIds": [
      "subj-006",
      "subj-001"
    ],
    "photo": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2015-06-15"
  },
  {
    "id": "tch-007",
    "firstName": "Julie",
    "lastName": "Dupont",
    "gender": "F",
    "email": "julie.dupont@eduflow.com",
    "phone": "+261 34 75 159 18",
    "subjectIds": [
      "subj-007"
    ],
    "photo": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2016-07-15"
  },
  {
    "id": "tch-008",
    "firstName": "Thomas",
    "lastName": "Andriamampianina",
    "gender": "M",
    "email": "thomas.andriamampianina@eduflow.com",
    "phone": "+261 34 51 799 14",
    "subjectIds": [
      "subj-008",
      "subj-003"
    ],
    "photo": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2017-08-15"
  },
  {
    "id": "tch-009",
    "firstName": "Jean",
    "lastName": "Rakotomalala",
    "gender": "M",
    "email": "jean.rakotomalala@eduflow.com",
    "phone": "+261 34 17 769 78",
    "subjectIds": [
      "subj-001"
    ],
    "photo": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2018-09-15"
  },
  {
    "id": "tch-010",
    "firstName": "Aina",
    "lastName": "Bernard",
    "gender": "F",
    "email": "aina.bernard@eduflow.com",
    "phone": "+261 34 78 472 52",
    "subjectIds": [
      "subj-002",
      "subj-005"
    ],
    "photo": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2010-01-15"
  },
  {
    "id": "tch-011",
    "firstName": "Faly",
    "lastName": "Andriamampianina",
    "gender": "M",
    "email": "faly.andriamampianina@eduflow.com",
    "phone": "+261 34 35 458 36",
    "subjectIds": [
      "subj-003"
    ],
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2011-02-15"
  },
  {
    "id": "tch-012",
    "firstName": "Jean",
    "lastName": "Martin",
    "gender": "M",
    "email": "jean.martin@eduflow.com",
    "phone": "+261 34 10 080 64",
    "subjectIds": [
      "subj-004",
      "subj-007"
    ],
    "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2012-03-15"
  },
  {
    "id": "tch-013",
    "firstName": "Léa",
    "lastName": "Rakotomalala",
    "gender": "F",
    "email": "la.rakotomalala@eduflow.com",
    "phone": "+261 34 63 321 60",
    "subjectIds": [
      "subj-005"
    ],
    "photo": "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2013-04-15"
  },
  {
    "id": "tch-014",
    "firstName": "Rija",
    "lastName": "Rakotomalala",
    "gender": "M",
    "email": "rija.rakotomalala@eduflow.com",
    "phone": "+261 34 61 979 10",
    "subjectIds": [
      "subj-006",
      "subj-001"
    ],
    "photo": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2014-05-15"
  },
  {
    "id": "tch-015",
    "firstName": "David",
    "lastName": "Andriamampianina",
    "gender": "M",
    "email": "david.andriamampianina@eduflow.com",
    "phone": "+261 34 80 373 80",
    "subjectIds": [
      "subj-007"
    ],
    "photo": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2015-06-15"
  },
  {
    "id": "tch-016",
    "firstName": "Aina",
    "lastName": "Rakotomalala",
    "gender": "F",
    "email": "aina.rakotomalala@eduflow.com",
    "phone": "+261 34 28 732 53",
    "subjectIds": [
      "subj-008",
      "subj-003"
    ],
    "photo": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2016-07-15"
  },
  {
    "id": "tch-017",
    "firstName": "Kevin",
    "lastName": "Rakoto",
    "gender": "M",
    "email": "kevin.rakoto@eduflow.com",
    "phone": "+261 34 47 018 27",
    "subjectIds": [
      "subj-001"
    ],
    "photo": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2017-08-15"
  },
  {
    "id": "tch-018",
    "firstName": "Lucas",
    "lastName": "Ramanantsoa",
    "gender": "M",
    "email": "lucas.ramanantsoa@eduflow.com",
    "phone": "+261 34 67 809 23",
    "subjectIds": [
      "subj-002",
      "subj-005"
    ],
    "photo": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2018-09-15"
  },
  {
    "id": "tch-019",
    "firstName": "Nomena",
    "lastName": "Martin",
    "gender": "F",
    "email": "nomena.martin@eduflow.com",
    "phone": "+261 34 41 264 80",
    "subjectIds": [
      "subj-003"
    ],
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2010-01-15"
  },
  {
    "id": "tch-020",
    "firstName": "Lucas",
    "lastName": "Rasolofo",
    "gender": "M",
    "email": "lucas.rasolofo@eduflow.com",
    "phone": "+261 34 26 401 38",
    "subjectIds": [
      "subj-004",
      "subj-007"
    ],
    "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "bio": "Enseignant(e) expérimenté(e) spécialisé(e) dans l'accompagnement des élèves.",
    "hireDate": "2011-02-15"
  }
];
export const seedClasses: ClassRecord[] = [
  {
    "id": "cls-001",
    "name": "6ème",
    "level": "Collège",
    "room": "Bâtiment A - Salle 12",
    "teacherId": "tch-001",
    "capacity": 35,
    "studentCount": 8
  },
  {
    "id": "cls-002",
    "name": "5ème",
    "level": "Collège",
    "room": "Bâtiment A - Salle 14",
    "teacherId": "tch-002",
    "capacity": 35,
    "studentCount": 7
  },
  {
    "id": "cls-003",
    "name": "4ème",
    "level": "Collège",
    "room": "Bâtiment B - Salle 21",
    "teacherId": "tch-003",
    "capacity": 35,
    "studentCount": 7
  },
  {
    "id": "cls-004",
    "name": "3ème",
    "level": "Collège",
    "room": "Bâtiment B - Salle 22",
    "teacherId": "tch-004",
    "capacity": 35,
    "studentCount": 7
  },
  {
    "id": "cls-005",
    "name": "2nde",
    "level": "Lycée",
    "room": "Bâtiment C - Salle 31",
    "teacherId": "tch-005",
    "capacity": 35,
    "studentCount": 7
  },
  {
    "id": "cls-006",
    "name": "1ère",
    "level": "Lycée",
    "room": "Bâtiment C - Salle 32",
    "teacherId": "tch-006",
    "capacity": 35,
    "studentCount": 7
  },
  {
    "id": "cls-007",
    "name": "Terminale",
    "level": "Lycée",
    "room": "Bâtiment C - Salle 33",
    "teacherId": "tch-007",
    "capacity": 35,
    "studentCount": 7
  }
];
export const seedSubjects: SubjectRecord[] = [
  {
    "id": "subj-001",
    "name": "Mathématiques",
    "code": "MATH",
    "coefficient": 4,
    "description": "Algèbre, géométrie et analyse"
  },
  {
    "id": "subj-002",
    "name": "Physique",
    "code": "PHYS",
    "coefficient": 3,
    "description": "Mécanique, électricité et optique"
  },
  {
    "id": "subj-003",
    "name": "Français",
    "code": "FRAN",
    "coefficient": 4,
    "description": "Littérature, grammaire et expression écrite"
  },
  {
    "id": "subj-004",
    "name": "Anglais",
    "code": "ANGL",
    "coefficient": 3,
    "description": "Communication et compréhension orale/écrite"
  },
  {
    "id": "subj-005",
    "name": "SVT",
    "code": "SVT",
    "coefficient": 3,
    "description": "Sciences de la vie et de la Terre"
  },
  {
    "id": "subj-006",
    "name": "Histoire",
    "code": "HIST",
    "coefficient": 2,
    "description": "Histoire de Madagascar et du monde"
  },
  {
    "id": "subj-007",
    "name": "Géographie",
    "code": "GEO",
    "coefficient": 2,
    "description": "Géographie physique et humaine"
  },
  {
    "id": "subj-008",
    "name": "Informatique",
    "code": "INFO",
    "coefficient": 2,
    "description": "Algorithmique et bureautique"
  }
];
export const seedGrades: GradeRecord[] = [
  {
    "id": "grd-001",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 14.85,
    "coefficient": 2,
    "date": "2026-01-01",
    "comment": ""
  },
  {
    "id": "grd-002",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 15.17,
    "coefficient": 1,
    "date": "2026-02-01",
    "comment": ""
  },
  {
    "id": "grd-003",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 17.83,
    "coefficient": 3,
    "date": "2026-03-01",
    "comment": ""
  },
  {
    "id": "grd-004",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 9.96,
    "coefficient": 2,
    "date": "2026-04-01",
    "comment": ""
  },
  {
    "id": "grd-005",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 9.19,
    "coefficient": 1,
    "date": "2026-01-02",
    "comment": ""
  },
  {
    "id": "grd-006",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 19.53,
    "coefficient": 3,
    "date": "2026-02-02",
    "comment": ""
  },
  {
    "id": "grd-007",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 17.21,
    "coefficient": 2,
    "date": "2026-03-02",
    "comment": ""
  },
  {
    "id": "grd-008",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 16.17,
    "coefficient": 1,
    "date": "2026-04-02",
    "comment": ""
  },
  {
    "id": "grd-009",
    "studentId": "stu-003",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 18.94,
    "coefficient": 3,
    "date": "2026-01-03",
    "comment": ""
  },
  {
    "id": "grd-010",
    "studentId": "stu-003",
    "classId": "cls-003",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 9.99,
    "coefficient": 2,
    "date": "2026-02-03",
    "comment": ""
  },
  {
    "id": "grd-011",
    "studentId": "stu-003",
    "classId": "cls-003",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 11.86,
    "coefficient": 1,
    "date": "2026-03-03",
    "comment": ""
  },
  {
    "id": "grd-012",
    "studentId": "stu-003",
    "classId": "cls-003",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 15.29,
    "coefficient": 3,
    "date": "2026-04-03",
    "comment": ""
  },
  {
    "id": "grd-013",
    "studentId": "stu-004",
    "classId": "cls-004",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 9.46,
    "coefficient": 2,
    "date": "2026-01-04",
    "comment": ""
  },
  {
    "id": "grd-014",
    "studentId": "stu-004",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 9.76,
    "coefficient": 1,
    "date": "2026-02-04",
    "comment": ""
  },
  {
    "id": "grd-015",
    "studentId": "stu-004",
    "classId": "cls-004",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 13.35,
    "coefficient": 3,
    "date": "2026-03-04",
    "comment": ""
  },
  {
    "id": "grd-016",
    "studentId": "stu-004",
    "classId": "cls-004",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 13.31,
    "coefficient": 2,
    "date": "2026-04-04",
    "comment": ""
  },
  {
    "id": "grd-017",
    "studentId": "stu-005",
    "classId": "cls-005",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 13.45,
    "coefficient": 1,
    "date": "2026-01-05",
    "comment": ""
  },
  {
    "id": "grd-018",
    "studentId": "stu-005",
    "classId": "cls-005",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 14.01,
    "coefficient": 3,
    "date": "2026-02-05",
    "comment": ""
  },
  {
    "id": "grd-019",
    "studentId": "stu-005",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 13.06,
    "coefficient": 2,
    "date": "2026-03-05",
    "comment": ""
  },
  {
    "id": "grd-020",
    "studentId": "stu-005",
    "classId": "cls-005",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 9.7,
    "coefficient": 1,
    "date": "2026-04-05",
    "comment": ""
  },
  {
    "id": "grd-021",
    "studentId": "stu-006",
    "classId": "cls-006",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 13.45,
    "coefficient": 3,
    "date": "2026-01-06",
    "comment": ""
  },
  {
    "id": "grd-022",
    "studentId": "stu-006",
    "classId": "cls-006",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 10.35,
    "coefficient": 2,
    "date": "2026-02-06",
    "comment": ""
  },
  {
    "id": "grd-023",
    "studentId": "stu-006",
    "classId": "cls-006",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 16.91,
    "coefficient": 1,
    "date": "2026-03-06",
    "comment": ""
  },
  {
    "id": "grd-024",
    "studentId": "stu-006",
    "classId": "cls-006",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 18.43,
    "coefficient": 3,
    "date": "2026-04-06",
    "comment": ""
  },
  {
    "id": "grd-025",
    "studentId": "stu-007",
    "classId": "cls-007",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 17.04,
    "coefficient": 2,
    "date": "2026-01-07",
    "comment": ""
  },
  {
    "id": "grd-026",
    "studentId": "stu-007",
    "classId": "cls-007",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 10.96,
    "coefficient": 1,
    "date": "2026-02-07",
    "comment": ""
  },
  {
    "id": "grd-027",
    "studentId": "stu-007",
    "classId": "cls-007",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 16.45,
    "coefficient": 3,
    "date": "2026-03-07",
    "comment": ""
  },
  {
    "id": "grd-028",
    "studentId": "stu-007",
    "classId": "cls-007",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 17.79,
    "coefficient": 2,
    "date": "2026-04-07",
    "comment": ""
  },
  {
    "id": "grd-029",
    "studentId": "stu-008",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 10.7,
    "coefficient": 1,
    "date": "2026-01-08",
    "comment": ""
  },
  {
    "id": "grd-030",
    "studentId": "stu-008",
    "classId": "cls-001",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 8.37,
    "coefficient": 3,
    "date": "2026-02-08",
    "comment": ""
  },
  {
    "id": "grd-031",
    "studentId": "stu-008",
    "classId": "cls-001",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 17.08,
    "coefficient": 2,
    "date": "2026-03-08",
    "comment": ""
  },
  {
    "id": "grd-032",
    "studentId": "stu-008",
    "classId": "cls-001",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 11.67,
    "coefficient": 1,
    "date": "2026-04-08",
    "comment": ""
  },
  {
    "id": "grd-033",
    "studentId": "stu-009",
    "classId": "cls-002",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 10.64,
    "coefficient": 3,
    "date": "2026-01-09",
    "comment": ""
  },
  {
    "id": "grd-034",
    "studentId": "stu-009",
    "classId": "cls-002",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 10.62,
    "coefficient": 2,
    "date": "2026-02-09",
    "comment": ""
  },
  {
    "id": "grd-035",
    "studentId": "stu-009",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 13.77,
    "coefficient": 1,
    "date": "2026-03-09",
    "comment": ""
  },
  {
    "id": "grd-036",
    "studentId": "stu-009",
    "classId": "cls-002",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 17.31,
    "coefficient": 3,
    "date": "2026-04-09",
    "comment": ""
  },
  {
    "id": "grd-037",
    "studentId": "stu-010",
    "classId": "cls-003",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 16.07,
    "coefficient": 2,
    "date": "2026-01-10",
    "comment": ""
  },
  {
    "id": "grd-038",
    "studentId": "stu-010",
    "classId": "cls-003",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 8.39,
    "coefficient": 1,
    "date": "2026-02-10",
    "comment": ""
  },
  {
    "id": "grd-039",
    "studentId": "stu-010",
    "classId": "cls-003",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 10.05,
    "coefficient": 3,
    "date": "2026-03-10",
    "comment": ""
  },
  {
    "id": "grd-040",
    "studentId": "stu-010",
    "classId": "cls-003",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 16.71,
    "coefficient": 2,
    "date": "2026-04-10",
    "comment": ""
  },
  {
    "id": "grd-041",
    "studentId": "stu-011",
    "classId": "cls-004",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 14.03,
    "coefficient": 1,
    "date": "2026-01-11",
    "comment": ""
  },
  {
    "id": "grd-042",
    "studentId": "stu-011",
    "classId": "cls-004",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 12.13,
    "coefficient": 3,
    "date": "2026-02-11",
    "comment": ""
  },
  {
    "id": "grd-043",
    "studentId": "stu-011",
    "classId": "cls-004",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 14.87,
    "coefficient": 2,
    "date": "2026-03-11",
    "comment": ""
  },
  {
    "id": "grd-044",
    "studentId": "stu-011",
    "classId": "cls-004",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 13.35,
    "coefficient": 1,
    "date": "2026-04-11",
    "comment": ""
  },
  {
    "id": "grd-045",
    "studentId": "stu-012",
    "classId": "cls-005",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 11.41,
    "coefficient": 3,
    "date": "2026-01-12",
    "comment": ""
  },
  {
    "id": "grd-046",
    "studentId": "stu-012",
    "classId": "cls-005",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 19.68,
    "coefficient": 2,
    "date": "2026-02-12",
    "comment": ""
  },
  {
    "id": "grd-047",
    "studentId": "stu-012",
    "classId": "cls-005",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 9.08,
    "coefficient": 1,
    "date": "2026-03-12",
    "comment": ""
  },
  {
    "id": "grd-048",
    "studentId": "stu-012",
    "classId": "cls-005",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 19.26,
    "coefficient": 3,
    "date": "2026-04-12",
    "comment": ""
  },
  {
    "id": "grd-049",
    "studentId": "stu-013",
    "classId": "cls-006",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 16.98,
    "coefficient": 2,
    "date": "2026-01-13",
    "comment": ""
  },
  {
    "id": "grd-050",
    "studentId": "stu-013",
    "classId": "cls-006",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 14.36,
    "coefficient": 1,
    "date": "2026-02-13",
    "comment": ""
  },
  {
    "id": "grd-051",
    "studentId": "stu-013",
    "classId": "cls-006",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 15.39,
    "coefficient": 3,
    "date": "2026-03-13",
    "comment": ""
  },
  {
    "id": "grd-052",
    "studentId": "stu-013",
    "classId": "cls-006",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 13.56,
    "coefficient": 2,
    "date": "2026-04-13",
    "comment": ""
  },
  {
    "id": "grd-053",
    "studentId": "stu-014",
    "classId": "cls-007",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 9.42,
    "coefficient": 1,
    "date": "2026-01-14",
    "comment": ""
  },
  {
    "id": "grd-054",
    "studentId": "stu-014",
    "classId": "cls-007",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 9.92,
    "coefficient": 3,
    "date": "2026-02-14",
    "comment": ""
  },
  {
    "id": "grd-055",
    "studentId": "stu-014",
    "classId": "cls-007",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 17.01,
    "coefficient": 2,
    "date": "2026-03-14",
    "comment": ""
  },
  {
    "id": "grd-056",
    "studentId": "stu-014",
    "classId": "cls-007",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 14.61,
    "coefficient": 1,
    "date": "2026-04-14",
    "comment": ""
  },
  {
    "id": "grd-057",
    "studentId": "stu-015",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 15.98,
    "coefficient": 3,
    "date": "2026-01-15",
    "comment": ""
  },
  {
    "id": "grd-058",
    "studentId": "stu-015",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 8.64,
    "coefficient": 2,
    "date": "2026-02-15",
    "comment": ""
  },
  {
    "id": "grd-059",
    "studentId": "stu-015",
    "classId": "cls-001",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 17.11,
    "coefficient": 1,
    "date": "2026-03-15",
    "comment": ""
  },
  {
    "id": "grd-060",
    "studentId": "stu-015",
    "classId": "cls-001",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 11.61,
    "coefficient": 3,
    "date": "2026-04-15",
    "comment": ""
  },
  {
    "id": "grd-061",
    "studentId": "stu-016",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 12.78,
    "coefficient": 2,
    "date": "2026-01-16",
    "comment": ""
  },
  {
    "id": "grd-062",
    "studentId": "stu-016",
    "classId": "cls-002",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 10.01,
    "coefficient": 1,
    "date": "2026-02-16",
    "comment": ""
  },
  {
    "id": "grd-063",
    "studentId": "stu-016",
    "classId": "cls-002",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 13.8,
    "coefficient": 3,
    "date": "2026-03-16",
    "comment": ""
  },
  {
    "id": "grd-064",
    "studentId": "stu-016",
    "classId": "cls-002",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 16.51,
    "coefficient": 2,
    "date": "2026-04-16",
    "comment": ""
  },
  {
    "id": "grd-065",
    "studentId": "stu-017",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 11.21,
    "coefficient": 1,
    "date": "2026-01-17",
    "comment": ""
  },
  {
    "id": "grd-066",
    "studentId": "stu-017",
    "classId": "cls-003",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 11.93,
    "coefficient": 3,
    "date": "2026-02-17",
    "comment": ""
  },
  {
    "id": "grd-067",
    "studentId": "stu-017",
    "classId": "cls-003",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 15,
    "coefficient": 2,
    "date": "2026-03-17",
    "comment": ""
  },
  {
    "id": "grd-068",
    "studentId": "stu-017",
    "classId": "cls-003",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 13.45,
    "coefficient": 1,
    "date": "2026-04-17",
    "comment": ""
  },
  {
    "id": "grd-069",
    "studentId": "stu-018",
    "classId": "cls-004",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 8.98,
    "coefficient": 3,
    "date": "2026-01-18",
    "comment": ""
  },
  {
    "id": "grd-070",
    "studentId": "stu-018",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 8.51,
    "coefficient": 2,
    "date": "2026-02-18",
    "comment": ""
  },
  {
    "id": "grd-071",
    "studentId": "stu-018",
    "classId": "cls-004",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 12.86,
    "coefficient": 1,
    "date": "2026-03-18",
    "comment": ""
  },
  {
    "id": "grd-072",
    "studentId": "stu-018",
    "classId": "cls-004",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 19.97,
    "coefficient": 3,
    "date": "2026-04-18",
    "comment": ""
  },
  {
    "id": "grd-073",
    "studentId": "stu-019",
    "classId": "cls-005",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 17.69,
    "coefficient": 2,
    "date": "2026-01-19",
    "comment": ""
  },
  {
    "id": "grd-074",
    "studentId": "stu-019",
    "classId": "cls-005",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 19.26,
    "coefficient": 1,
    "date": "2026-02-19",
    "comment": ""
  },
  {
    "id": "grd-075",
    "studentId": "stu-019",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 14.61,
    "coefficient": 3,
    "date": "2026-03-19",
    "comment": ""
  },
  {
    "id": "grd-076",
    "studentId": "stu-019",
    "classId": "cls-005",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 11.47,
    "coefficient": 2,
    "date": "2026-04-19",
    "comment": ""
  },
  {
    "id": "grd-077",
    "studentId": "stu-020",
    "classId": "cls-006",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 13.26,
    "coefficient": 1,
    "date": "2026-01-20",
    "comment": ""
  },
  {
    "id": "grd-078",
    "studentId": "stu-020",
    "classId": "cls-006",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 18.51,
    "coefficient": 3,
    "date": "2026-02-20",
    "comment": ""
  },
  {
    "id": "grd-079",
    "studentId": "stu-020",
    "classId": "cls-006",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 16.92,
    "coefficient": 2,
    "date": "2026-03-20",
    "comment": ""
  },
  {
    "id": "grd-080",
    "studentId": "stu-020",
    "classId": "cls-006",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 8.27,
    "coefficient": 1,
    "date": "2026-04-20",
    "comment": ""
  },
  {
    "id": "grd-081",
    "studentId": "stu-021",
    "classId": "cls-007",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 11.25,
    "coefficient": 3,
    "date": "2026-01-21",
    "comment": ""
  },
  {
    "id": "grd-082",
    "studentId": "stu-021",
    "classId": "cls-007",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 10.71,
    "coefficient": 2,
    "date": "2026-02-21",
    "comment": ""
  },
  {
    "id": "grd-083",
    "studentId": "stu-021",
    "classId": "cls-007",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 8.21,
    "coefficient": 1,
    "date": "2026-03-21",
    "comment": ""
  },
  {
    "id": "grd-084",
    "studentId": "stu-021",
    "classId": "cls-007",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 15.75,
    "coefficient": 3,
    "date": "2026-04-21",
    "comment": ""
  },
  {
    "id": "grd-085",
    "studentId": "stu-022",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 19.01,
    "coefficient": 2,
    "date": "2026-01-22",
    "comment": ""
  },
  {
    "id": "grd-086",
    "studentId": "stu-022",
    "classId": "cls-001",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 11.12,
    "coefficient": 1,
    "date": "2026-02-22",
    "comment": ""
  },
  {
    "id": "grd-087",
    "studentId": "stu-022",
    "classId": "cls-001",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 19.43,
    "coefficient": 3,
    "date": "2026-03-22",
    "comment": ""
  },
  {
    "id": "grd-088",
    "studentId": "stu-022",
    "classId": "cls-001",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 17.75,
    "coefficient": 2,
    "date": "2026-04-22",
    "comment": ""
  },
  {
    "id": "grd-089",
    "studentId": "stu-023",
    "classId": "cls-002",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 10.38,
    "coefficient": 1,
    "date": "2026-01-23",
    "comment": ""
  },
  {
    "id": "grd-090",
    "studentId": "stu-023",
    "classId": "cls-002",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 9.08,
    "coefficient": 3,
    "date": "2026-02-23",
    "comment": ""
  },
  {
    "id": "grd-091",
    "studentId": "stu-023",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 19.06,
    "coefficient": 2,
    "date": "2026-03-23",
    "comment": ""
  },
  {
    "id": "grd-092",
    "studentId": "stu-023",
    "classId": "cls-002",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 11.91,
    "coefficient": 1,
    "date": "2026-04-23",
    "comment": ""
  },
  {
    "id": "grd-093",
    "studentId": "stu-024",
    "classId": "cls-003",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 13.49,
    "coefficient": 3,
    "date": "2026-01-24",
    "comment": ""
  },
  {
    "id": "grd-094",
    "studentId": "stu-024",
    "classId": "cls-003",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 10.71,
    "coefficient": 2,
    "date": "2026-02-24",
    "comment": ""
  },
  {
    "id": "grd-095",
    "studentId": "stu-024",
    "classId": "cls-003",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 10.16,
    "coefficient": 1,
    "date": "2026-03-24",
    "comment": ""
  },
  {
    "id": "grd-096",
    "studentId": "stu-024",
    "classId": "cls-003",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 11.3,
    "coefficient": 3,
    "date": "2026-04-24",
    "comment": ""
  },
  {
    "id": "grd-097",
    "studentId": "stu-025",
    "classId": "cls-004",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 13.44,
    "coefficient": 2,
    "date": "2026-01-25",
    "comment": ""
  },
  {
    "id": "grd-098",
    "studentId": "stu-025",
    "classId": "cls-004",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 9.9,
    "coefficient": 1,
    "date": "2026-02-25",
    "comment": ""
  },
  {
    "id": "grd-099",
    "studentId": "stu-025",
    "classId": "cls-004",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 18.1,
    "coefficient": 3,
    "date": "2026-03-25",
    "comment": ""
  },
  {
    "id": "grd-100",
    "studentId": "stu-025",
    "classId": "cls-004",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 18.42,
    "coefficient": 2,
    "date": "2026-04-25",
    "comment": ""
  },
  {
    "id": "grd-101",
    "studentId": "stu-026",
    "classId": "cls-005",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 18.29,
    "coefficient": 1,
    "date": "2026-01-01",
    "comment": ""
  },
  {
    "id": "grd-102",
    "studentId": "stu-026",
    "classId": "cls-005",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 17.06,
    "coefficient": 3,
    "date": "2026-02-01",
    "comment": ""
  },
  {
    "id": "grd-103",
    "studentId": "stu-026",
    "classId": "cls-005",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 18.83,
    "coefficient": 2,
    "date": "2026-03-01",
    "comment": ""
  },
  {
    "id": "grd-104",
    "studentId": "stu-026",
    "classId": "cls-005",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 17.26,
    "coefficient": 1,
    "date": "2026-04-01",
    "comment": ""
  },
  {
    "id": "grd-105",
    "studentId": "stu-027",
    "classId": "cls-006",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 10.32,
    "coefficient": 3,
    "date": "2026-01-02",
    "comment": ""
  },
  {
    "id": "grd-106",
    "studentId": "stu-027",
    "classId": "cls-006",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 11.03,
    "coefficient": 2,
    "date": "2026-02-02",
    "comment": ""
  },
  {
    "id": "grd-107",
    "studentId": "stu-027",
    "classId": "cls-006",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 16.59,
    "coefficient": 1,
    "date": "2026-03-02",
    "comment": ""
  },
  {
    "id": "grd-108",
    "studentId": "stu-027",
    "classId": "cls-006",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 12.46,
    "coefficient": 3,
    "date": "2026-04-02",
    "comment": ""
  },
  {
    "id": "grd-109",
    "studentId": "stu-028",
    "classId": "cls-007",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 14.83,
    "coefficient": 2,
    "date": "2026-01-03",
    "comment": ""
  },
  {
    "id": "grd-110",
    "studentId": "stu-028",
    "classId": "cls-007",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 13.16,
    "coefficient": 1,
    "date": "2026-02-03",
    "comment": ""
  },
  {
    "id": "grd-111",
    "studentId": "stu-028",
    "classId": "cls-007",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 13.52,
    "coefficient": 3,
    "date": "2026-03-03",
    "comment": ""
  },
  {
    "id": "grd-112",
    "studentId": "stu-028",
    "classId": "cls-007",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 19.45,
    "coefficient": 2,
    "date": "2026-04-03",
    "comment": ""
  },
  {
    "id": "grd-113",
    "studentId": "stu-029",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 9.1,
    "coefficient": 1,
    "date": "2026-01-04",
    "comment": ""
  },
  {
    "id": "grd-114",
    "studentId": "stu-029",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 13.41,
    "coefficient": 3,
    "date": "2026-02-04",
    "comment": ""
  },
  {
    "id": "grd-115",
    "studentId": "stu-029",
    "classId": "cls-001",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 19.79,
    "coefficient": 2,
    "date": "2026-03-04",
    "comment": ""
  },
  {
    "id": "grd-116",
    "studentId": "stu-029",
    "classId": "cls-001",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 10.67,
    "coefficient": 1,
    "date": "2026-04-04",
    "comment": ""
  },
  {
    "id": "grd-117",
    "studentId": "stu-030",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 15.59,
    "coefficient": 3,
    "date": "2026-01-05",
    "comment": ""
  },
  {
    "id": "grd-118",
    "studentId": "stu-030",
    "classId": "cls-002",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 12.43,
    "coefficient": 2,
    "date": "2026-02-05",
    "comment": ""
  },
  {
    "id": "grd-119",
    "studentId": "stu-030",
    "classId": "cls-002",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 10.71,
    "coefficient": 1,
    "date": "2026-03-05",
    "comment": ""
  },
  {
    "id": "grd-120",
    "studentId": "stu-030",
    "classId": "cls-002",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 8.99,
    "coefficient": 3,
    "date": "2026-04-05",
    "comment": ""
  },
  {
    "id": "grd-121",
    "studentId": "stu-031",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 12.62,
    "coefficient": 2,
    "date": "2026-01-06",
    "comment": ""
  },
  {
    "id": "grd-122",
    "studentId": "stu-031",
    "classId": "cls-003",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 16.1,
    "coefficient": 1,
    "date": "2026-02-06",
    "comment": ""
  },
  {
    "id": "grd-123",
    "studentId": "stu-031",
    "classId": "cls-003",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 12.08,
    "coefficient": 3,
    "date": "2026-03-06",
    "comment": ""
  },
  {
    "id": "grd-124",
    "studentId": "stu-031",
    "classId": "cls-003",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 19.39,
    "coefficient": 2,
    "date": "2026-04-06",
    "comment": ""
  },
  {
    "id": "grd-125",
    "studentId": "stu-032",
    "classId": "cls-004",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 8.9,
    "coefficient": 1,
    "date": "2026-01-07",
    "comment": ""
  },
  {
    "id": "grd-126",
    "studentId": "stu-032",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 12.49,
    "coefficient": 3,
    "date": "2026-02-07",
    "comment": ""
  },
  {
    "id": "grd-127",
    "studentId": "stu-032",
    "classId": "cls-004",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 17.18,
    "coefficient": 2,
    "date": "2026-03-07",
    "comment": ""
  },
  {
    "id": "grd-128",
    "studentId": "stu-032",
    "classId": "cls-004",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 18.94,
    "coefficient": 1,
    "date": "2026-04-07",
    "comment": ""
  },
  {
    "id": "grd-129",
    "studentId": "stu-033",
    "classId": "cls-005",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 11.83,
    "coefficient": 3,
    "date": "2026-01-08",
    "comment": ""
  },
  {
    "id": "grd-130",
    "studentId": "stu-033",
    "classId": "cls-005",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 12.07,
    "coefficient": 2,
    "date": "2026-02-08",
    "comment": ""
  },
  {
    "id": "grd-131",
    "studentId": "stu-033",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 12.75,
    "coefficient": 1,
    "date": "2026-03-08",
    "comment": ""
  },
  {
    "id": "grd-132",
    "studentId": "stu-033",
    "classId": "cls-005",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 9.84,
    "coefficient": 3,
    "date": "2026-04-08",
    "comment": ""
  },
  {
    "id": "grd-133",
    "studentId": "stu-034",
    "classId": "cls-006",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 18.86,
    "coefficient": 2,
    "date": "2026-01-09",
    "comment": ""
  },
  {
    "id": "grd-134",
    "studentId": "stu-034",
    "classId": "cls-006",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 14.85,
    "coefficient": 1,
    "date": "2026-02-09",
    "comment": ""
  },
  {
    "id": "grd-135",
    "studentId": "stu-034",
    "classId": "cls-006",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 12.27,
    "coefficient": 3,
    "date": "2026-03-09",
    "comment": ""
  },
  {
    "id": "grd-136",
    "studentId": "stu-034",
    "classId": "cls-006",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 15.37,
    "coefficient": 2,
    "date": "2026-04-09",
    "comment": ""
  },
  {
    "id": "grd-137",
    "studentId": "stu-035",
    "classId": "cls-007",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 14.45,
    "coefficient": 1,
    "date": "2026-01-10",
    "comment": ""
  },
  {
    "id": "grd-138",
    "studentId": "stu-035",
    "classId": "cls-007",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 17.98,
    "coefficient": 3,
    "date": "2026-02-10",
    "comment": ""
  },
  {
    "id": "grd-139",
    "studentId": "stu-035",
    "classId": "cls-007",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 18.95,
    "coefficient": 2,
    "date": "2026-03-10",
    "comment": ""
  },
  {
    "id": "grd-140",
    "studentId": "stu-035",
    "classId": "cls-007",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 14.88,
    "coefficient": 1,
    "date": "2026-04-10",
    "comment": ""
  },
  {
    "id": "grd-141",
    "studentId": "stu-036",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 14.22,
    "coefficient": 3,
    "date": "2026-01-11",
    "comment": ""
  },
  {
    "id": "grd-142",
    "studentId": "stu-036",
    "classId": "cls-001",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 15.62,
    "coefficient": 2,
    "date": "2026-02-11",
    "comment": ""
  },
  {
    "id": "grd-143",
    "studentId": "stu-036",
    "classId": "cls-001",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 8.6,
    "coefficient": 1,
    "date": "2026-03-11",
    "comment": ""
  },
  {
    "id": "grd-144",
    "studentId": "stu-036",
    "classId": "cls-001",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 16.32,
    "coefficient": 3,
    "date": "2026-04-11",
    "comment": ""
  },
  {
    "id": "grd-145",
    "studentId": "stu-037",
    "classId": "cls-002",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 13.29,
    "coefficient": 2,
    "date": "2026-01-12",
    "comment": ""
  },
  {
    "id": "grd-146",
    "studentId": "stu-037",
    "classId": "cls-002",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 13.37,
    "coefficient": 1,
    "date": "2026-02-12",
    "comment": ""
  },
  {
    "id": "grd-147",
    "studentId": "stu-037",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 13.63,
    "coefficient": 3,
    "date": "2026-03-12",
    "comment": ""
  },
  {
    "id": "grd-148",
    "studentId": "stu-037",
    "classId": "cls-002",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 10.78,
    "coefficient": 2,
    "date": "2026-04-12",
    "comment": ""
  },
  {
    "id": "grd-149",
    "studentId": "stu-038",
    "classId": "cls-003",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 14.63,
    "coefficient": 1,
    "date": "2026-01-13",
    "comment": ""
  },
  {
    "id": "grd-150",
    "studentId": "stu-038",
    "classId": "cls-003",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 16.09,
    "coefficient": 3,
    "date": "2026-02-13",
    "comment": ""
  },
  {
    "id": "grd-151",
    "studentId": "stu-038",
    "classId": "cls-003",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 17.37,
    "coefficient": 2,
    "date": "2026-03-13",
    "comment": ""
  },
  {
    "id": "grd-152",
    "studentId": "stu-038",
    "classId": "cls-003",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 15.44,
    "coefficient": 1,
    "date": "2026-04-13",
    "comment": ""
  },
  {
    "id": "grd-153",
    "studentId": "stu-039",
    "classId": "cls-004",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 16.21,
    "coefficient": 3,
    "date": "2026-01-14",
    "comment": ""
  },
  {
    "id": "grd-154",
    "studentId": "stu-039",
    "classId": "cls-004",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 17.17,
    "coefficient": 2,
    "date": "2026-02-14",
    "comment": ""
  },
  {
    "id": "grd-155",
    "studentId": "stu-039",
    "classId": "cls-004",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 12.76,
    "coefficient": 1,
    "date": "2026-03-14",
    "comment": ""
  },
  {
    "id": "grd-156",
    "studentId": "stu-039",
    "classId": "cls-004",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 11.8,
    "coefficient": 3,
    "date": "2026-04-14",
    "comment": ""
  },
  {
    "id": "grd-157",
    "studentId": "stu-040",
    "classId": "cls-005",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 8.93,
    "coefficient": 2,
    "date": "2026-01-15",
    "comment": ""
  },
  {
    "id": "grd-158",
    "studentId": "stu-040",
    "classId": "cls-005",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 9.34,
    "coefficient": 1,
    "date": "2026-02-15",
    "comment": ""
  },
  {
    "id": "grd-159",
    "studentId": "stu-040",
    "classId": "cls-005",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 18.48,
    "coefficient": 3,
    "date": "2026-03-15",
    "comment": ""
  },
  {
    "id": "grd-160",
    "studentId": "stu-040",
    "classId": "cls-005",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 19.4,
    "coefficient": 2,
    "date": "2026-04-15",
    "comment": ""
  },
  {
    "id": "grd-161",
    "studentId": "stu-041",
    "classId": "cls-006",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 18.01,
    "coefficient": 1,
    "date": "2026-01-16",
    "comment": ""
  },
  {
    "id": "grd-162",
    "studentId": "stu-041",
    "classId": "cls-006",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 15.39,
    "coefficient": 3,
    "date": "2026-02-16",
    "comment": ""
  },
  {
    "id": "grd-163",
    "studentId": "stu-041",
    "classId": "cls-006",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 8.22,
    "coefficient": 2,
    "date": "2026-03-16",
    "comment": ""
  },
  {
    "id": "grd-164",
    "studentId": "stu-041",
    "classId": "cls-006",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 12.17,
    "coefficient": 1,
    "date": "2026-04-16",
    "comment": ""
  },
  {
    "id": "grd-165",
    "studentId": "stu-042",
    "classId": "cls-007",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 15.85,
    "coefficient": 3,
    "date": "2026-01-17",
    "comment": ""
  },
  {
    "id": "grd-166",
    "studentId": "stu-042",
    "classId": "cls-007",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 9.15,
    "coefficient": 2,
    "date": "2026-02-17",
    "comment": ""
  },
  {
    "id": "grd-167",
    "studentId": "stu-042",
    "classId": "cls-007",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 19.04,
    "coefficient": 1,
    "date": "2026-03-17",
    "comment": ""
  },
  {
    "id": "grd-168",
    "studentId": "stu-042",
    "classId": "cls-007",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 11.99,
    "coefficient": 3,
    "date": "2026-04-17",
    "comment": ""
  },
  {
    "id": "grd-169",
    "studentId": "stu-043",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 8.5,
    "coefficient": 2,
    "date": "2026-01-18",
    "comment": ""
  },
  {
    "id": "grd-170",
    "studentId": "stu-043",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 10.22,
    "coefficient": 1,
    "date": "2026-02-18",
    "comment": ""
  },
  {
    "id": "grd-171",
    "studentId": "stu-043",
    "classId": "cls-001",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 10.32,
    "coefficient": 3,
    "date": "2026-03-18",
    "comment": ""
  },
  {
    "id": "grd-172",
    "studentId": "stu-043",
    "classId": "cls-001",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 16.23,
    "coefficient": 2,
    "date": "2026-04-18",
    "comment": ""
  },
  {
    "id": "grd-173",
    "studentId": "stu-044",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 9.93,
    "coefficient": 1,
    "date": "2026-01-19",
    "comment": ""
  },
  {
    "id": "grd-174",
    "studentId": "stu-044",
    "classId": "cls-002",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 8.16,
    "coefficient": 3,
    "date": "2026-02-19",
    "comment": ""
  },
  {
    "id": "grd-175",
    "studentId": "stu-044",
    "classId": "cls-002",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 16.6,
    "coefficient": 2,
    "date": "2026-03-19",
    "comment": ""
  },
  {
    "id": "grd-176",
    "studentId": "stu-044",
    "classId": "cls-002",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 17.1,
    "coefficient": 1,
    "date": "2026-04-19",
    "comment": ""
  },
  {
    "id": "grd-177",
    "studentId": "stu-045",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 18.58,
    "coefficient": 3,
    "date": "2026-01-20",
    "comment": ""
  },
  {
    "id": "grd-178",
    "studentId": "stu-045",
    "classId": "cls-003",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "devoir",
    "score": 14.06,
    "coefficient": 2,
    "date": "2026-02-20",
    "comment": ""
  },
  {
    "id": "grd-179",
    "studentId": "stu-045",
    "classId": "cls-003",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "interrogation",
    "score": 11.36,
    "coefficient": 1,
    "date": "2026-03-20",
    "comment": ""
  },
  {
    "id": "grd-180",
    "studentId": "stu-045",
    "classId": "cls-003",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 19.73,
    "coefficient": 3,
    "date": "2026-04-20",
    "comment": ""
  },
  {
    "id": "grd-181",
    "studentId": "stu-046",
    "classId": "cls-004",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 15.48,
    "coefficient": 2,
    "date": "2026-01-21",
    "comment": ""
  },
  {
    "id": "grd-182",
    "studentId": "stu-046",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 10.17,
    "coefficient": 1,
    "date": "2026-02-21",
    "comment": ""
  },
  {
    "id": "grd-183",
    "studentId": "stu-046",
    "classId": "cls-004",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "examen",
    "score": 19.25,
    "coefficient": 3,
    "date": "2026-03-21",
    "comment": ""
  },
  {
    "id": "grd-184",
    "studentId": "stu-046",
    "classId": "cls-004",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "devoir",
    "score": 18.77,
    "coefficient": 2,
    "date": "2026-04-21",
    "comment": ""
  },
  {
    "id": "grd-185",
    "studentId": "stu-047",
    "classId": "cls-005",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 9.83,
    "coefficient": 1,
    "date": "2026-01-22",
    "comment": ""
  },
  {
    "id": "grd-186",
    "studentId": "stu-047",
    "classId": "cls-005",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "examen",
    "score": 12.21,
    "coefficient": 3,
    "date": "2026-02-22",
    "comment": ""
  },
  {
    "id": "grd-187",
    "studentId": "stu-047",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "devoir",
    "score": 13.21,
    "coefficient": 2,
    "date": "2026-03-22",
    "comment": ""
  },
  {
    "id": "grd-188",
    "studentId": "stu-047",
    "classId": "cls-005",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "interrogation",
    "score": 14.22,
    "coefficient": 1,
    "date": "2026-04-22",
    "comment": ""
  },
  {
    "id": "grd-189",
    "studentId": "stu-048",
    "classId": "cls-006",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "examen",
    "score": 19.48,
    "coefficient": 3,
    "date": "2026-01-23",
    "comment": ""
  },
  {
    "id": "grd-190",
    "studentId": "stu-048",
    "classId": "cls-006",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 8.7,
    "coefficient": 2,
    "date": "2026-02-23",
    "comment": ""
  },
  {
    "id": "grd-191",
    "studentId": "stu-048",
    "classId": "cls-006",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "interrogation",
    "score": 15.7,
    "coefficient": 1,
    "date": "2026-03-23",
    "comment": ""
  },
  {
    "id": "grd-192",
    "studentId": "stu-048",
    "classId": "cls-006",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "examen",
    "score": 15.38,
    "coefficient": 3,
    "date": "2026-04-23",
    "comment": ""
  },
  {
    "id": "grd-193",
    "studentId": "stu-049",
    "classId": "cls-007",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "type": "devoir",
    "score": 12.03,
    "coefficient": 2,
    "date": "2026-01-24",
    "comment": ""
  },
  {
    "id": "grd-194",
    "studentId": "stu-049",
    "classId": "cls-007",
    "subjectId": "subj-003",
    "teacherId": "tch-003",
    "type": "interrogation",
    "score": 15.16,
    "coefficient": 1,
    "date": "2026-02-24",
    "comment": ""
  },
  {
    "id": "grd-195",
    "studentId": "stu-049",
    "classId": "cls-007",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "type": "examen",
    "score": 10.33,
    "coefficient": 3,
    "date": "2026-03-24",
    "comment": ""
  },
  {
    "id": "grd-196",
    "studentId": "stu-049",
    "classId": "cls-007",
    "subjectId": "subj-007",
    "teacherId": "tch-004",
    "type": "devoir",
    "score": 13.38,
    "coefficient": 2,
    "date": "2026-04-24",
    "comment": ""
  },
  {
    "id": "grd-197",
    "studentId": "stu-050",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "type": "interrogation",
    "score": 19.28,
    "coefficient": 1,
    "date": "2026-01-25",
    "comment": ""
  },
  {
    "id": "grd-198",
    "studentId": "stu-050",
    "classId": "cls-001",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "type": "examen",
    "score": 14.76,
    "coefficient": 3,
    "date": "2026-02-25",
    "comment": ""
  },
  {
    "id": "grd-199",
    "studentId": "stu-050",
    "classId": "cls-001",
    "subjectId": "subj-006",
    "teacherId": "tch-006",
    "type": "devoir",
    "score": 8.17,
    "coefficient": 2,
    "date": "2026-03-25",
    "comment": ""
  },
  {
    "id": "grd-200",
    "studentId": "stu-050",
    "classId": "cls-001",
    "subjectId": "subj-008",
    "teacherId": "tch-008",
    "type": "interrogation",
    "score": 13.87,
    "coefficient": 1,
    "date": "2026-04-25",
    "comment": ""
  }
];
export const seedAbsences: AbsenceRecord[] = [
  {
    "id": "abs-001",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "date": "2026-03-12",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": true,
    "justification": "Certificat médical",
    "note": "",
    "createdAt": "2026-03-12T08:05:00.000Z"
  },
  {
    "id": "abs-002",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "teacherId": "tch-001",
    "date": "2026-04-02",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "retard",
    "justified": true,
    "justification": "Problème de transport",
    "note": "Arrivé 15min en retard",
    "createdAt": "2026-04-02T09:15:00.000Z"
  },
  {
    "id": "abs-003",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "date": "2026-05-15",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-05-15T08:05:00.000Z"
  },
  {
    "id": "abs-004",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-003",
    "teacherId": "tch-002",
    "date": "2026-02-20",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": true,
    "justification": "Rendez-vous médical",
    "note": "",
    "createdAt": "2026-02-20T08:10:00.000Z"
  },
  {
    "id": "abs-005",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-001",
    "teacherId": "tch-002",
    "date": "2026-04-10",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "retard",
    "justified": true,
    "justification": "Embouteillage",
    "note": "",
    "createdAt": "2026-04-10T09:10:00.000Z"
  },
  {
    "id": "abs-006",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "date": "2026-06-03",
    "startTime": "10:15",
    "endTime": "11:15",
    "status": "absent",
    "justified": true,
    "justification": "Événement familial",
    "note": "",
    "createdAt": "2026-06-03T10:20:00.000Z"
  },
  {
    "id": "abs-007",
    "studentId": "stu-005",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "date": "2026-03-12",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent_journee",
    "justified": true,
    "justification": "Maladie — fièvre",
    "note": "Parents contactés",
    "createdAt": "2026-03-12T08:02:00.000Z"
  },
  {
    "id": "abs-008",
    "studentId": "stu-006",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "teacherId": "tch-001",
    "date": "2026-04-18",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "retard",
    "justified": false,
    "justification": null,
    "note": "10 min de retard",
    "createdAt": "2026-04-18T09:10:00.000Z"
  },
  {
    "id": "abs-009",
    "studentId": "stu-008",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "date": "2026-05-20",
    "startTime": "11:15",
    "endTime": "12:15",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-05-20T11:20:00.000Z"
  },
  {
    "id": "abs-010",
    "studentId": "stu-010",
    "classId": "cls-002",
    "subjectId": "subj-004",
    "teacherId": "tch-002",
    "date": "2026-03-25",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": true,
    "justification": "Concours sportif",
    "note": "Autorisation parents",
    "createdAt": "2026-03-25T08:00:00.000Z"
  },
  {
    "id": "abs-011",
    "studentId": "stu-012",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "teacherId": "tch-002",
    "date": "2026-04-28",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-04-28T09:05:00.000Z"
  },
  {
    "id": "abs-012",
    "studentId": "stu-015",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "teacherId": "tch-003",
    "date": "2026-05-10",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "retard",
    "justified": true,
    "justification": "Bus en retard",
    "note": "",
    "createdAt": "2026-05-10T08:20:00.000Z"
  },
  {
    "id": "abs-013",
    "studentId": "stu-018",
    "classId": "cls-003",
    "subjectId": "subj-006",
    "teacherId": "tch-003",
    "date": "2026-06-01",
    "startTime": "10:15",
    "endTime": "11:15",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-06-01T10:20:00.000Z"
  },
  {
    "id": "abs-014",
    "studentId": "stu-022",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "teacherId": "tch-004",
    "date": "2026-03-18",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent_journee",
    "justified": true,
    "justification": "Décès familial",
    "note": "Absence signalée par la direction",
    "createdAt": "2026-03-18T08:00:00.000Z"
  },
  {
    "id": "abs-015",
    "studentId": "stu-025",
    "classId": "cls-004",
    "subjectId": "subj-001",
    "teacherId": "tch-004",
    "date": "2026-04-15",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-04-15T09:05:00.000Z"
  },
  {
    "id": "abs-016",
    "studentId": "stu-028",
    "classId": "cls-005",
    "subjectId": "subj-002",
    "teacherId": "tch-005",
    "date": "2026-05-08",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "retard",
    "justified": true,
    "justification": "Rendez-vous médical",
    "note": "20 min de retard",
    "createdAt": "2026-05-08T08:20:00.000Z"
  },
  {
    "id": "abs-017",
    "studentId": "stu-030",
    "classId": "cls-005",
    "subjectId": "subj-003",
    "teacherId": "tch-005",
    "date": "2026-06-05",
    "startTime": "10:15",
    "endTime": "11:15",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-06-05T10:20:00.000Z"
  },
  {
    "id": "abs-018",
    "studentId": "stu-035",
    "classId": "cls-006",
    "subjectId": "subj-001",
    "teacherId": "tch-006",
    "date": "2026-04-22",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": true,
    "justification": "Examen médical",
    "note": "",
    "createdAt": "2026-04-22T08:05:00.000Z"
  },
  {
    "id": "abs-019",
    "studentId": "stu-038",
    "classId": "cls-006",
    "subjectId": "subj-005",
    "teacherId": "tch-006",
    "date": "2026-05-22",
    "startTime": "11:15",
    "endTime": "12:15",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-05-22T11:20:00.000Z"
  },
  {
    "id": "abs-020",
    "studentId": "stu-042",
    "classId": "cls-007",
    "subjectId": "subj-001",
    "teacherId": "tch-007",
    "date": "2026-03-30",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent_journee",
    "justified": true,
    "justification": "Épreuve externe",
    "note": "Justificatif fourni",
    "createdAt": "2026-03-30T08:00:00.000Z"
  },
  {
    "id": "abs-021",
    "studentId": "stu-045",
    "classId": "cls-007",
    "subjectId": "subj-003",
    "teacherId": "tch-007",
    "date": "2026-04-25",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "retard",
    "justified": false,
    "justification": null,
    "note": "5 min de retard",
    "createdAt": "2026-04-25T09:05:00.000Z"
  },
  {
    "id": "abs-022",
    "studentId": "stu-048",
    "classId": "cls-007",
    "subjectId": "subj-008",
    "teacherId": "tch-007",
    "date": "2026-06-10",
    "startTime": "11:15",
    "endTime": "12:15",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-06-10T11:20:00.000Z"
  },
  {
    "id": "abs-023",
    "studentId": "stu-003",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "teacherId": "tch-003",
    "date": "2026-06-12",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": false,
    "justification": null,
    "note": "",
    "createdAt": "2026-06-12T08:05:00.000Z"
  },
  {
    "id": "abs-024",
    "studentId": "stu-007",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "teacherId": "tch-001",
    "date": "2026-06-15",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "retard",
    "justified": true,
    "justification": "Réveil en panne",
    "note": "15 min de retard",
    "createdAt": "2026-06-15T08:15:00.000Z"
  },
  {
    "id": "abs-025",
    "studentId": "stu-011",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "teacherId": "tch-002",
    "date": "2026-06-18",
    "startTime": "10:15",
    "endTime": "11:15",
    "status": "absent",
    "justified": true,
    "justification": "Certificat médical",
    "note": "",
    "createdAt": "2026-06-18T10:20:00.000Z"
  },
  {
    "id": "abs-026",
    "studentId": "stu-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "teacherId": "tch-001",
    "date": "2026-06-22",
    "startTime": "08:00",
    "endTime": "09:00",
    "status": "absent",
    "justified": false,
    "justification": "Certificat médical déposé chez la surveillante générale",
    "justificationStatus": "pending",
    "note": "",
    "createdAt": "2026-06-22T08:05:00.000Z"
  },
  {
    "id": "abs-027",
    "studentId": "stu-002",
    "classId": "cls-002",
    "subjectId": "subj-003",
    "teacherId": "tch-002",
    "date": "2026-06-25",
    "startTime": "09:00",
    "endTime": "10:00",
    "status": "retard",
    "justified": false,
    "justification": "Embouteillage sur la RN2, bus retardé",
    "justificationStatus": "pending",
    "note": "15 min de retard",
    "createdAt": "2026-06-25T09:15:00.000Z"
  }
];
export const seedParents: ParentRecord[] = [
  {
    "id": "par-001",
    "firstName": "Soa",
    "lastName": "Rakoto",
    "gender": "F",
    "phone": "+261 34 15 953 11",
    "email": "parent@eduflow.com",
    "photo": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    "address": "10 Rue de l'Indépendance, Antananarivo",
    "occupation": "Commerçante",
    "studentIds": [
      "stu-001",
      "stu-002"
    ]
  },
  {
    "id": "par-002",
    "firstName": "Hasina",
    "lastName": "Razafy",
    "gender": "M",
    "phone": "+261 34 57 745 06",
    "email": "hasina.razafy@eduflow.com",
    "photo": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "address": "11 Rue de l'Indépendance, Toamasina",
    "occupation": "Ingénieur",
    "studentIds": [
      "stu-003",
      "stu-004"
    ]
  },
  {
    "id": "par-003",
    "firstName": "Mialy",
    "lastName": "Martin",
    "gender": "F",
    "phone": "+261 34 16 458 68",
    "email": "mialy.martin@eduflow.com",
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    "address": "12 Rue de l'Indépendance, Fianarantsoa",
    "occupation": "Enseignante",
    "studentIds": [
      "stu-007"
    ]
  },
  {
    "id": "par-004",
    "firstName": "Tojo",
    "lastName": "Andriana",
    "gender": "M",
    "phone": "+261 34 27 257 14",
    "email": "tojo.andriana@eduflow.com",
    "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "address": "13 Rue de l'Indépendance, Antsirabe",
    "occupation": "Médecin",
    "studentIds": [
      "stu-010",
      "stu-011"
    ]
  },
  {
    "id": "par-005",
    "firstName": "Fanja",
    "lastName": "Ravelo",
    "gender": "F",
    "phone": "+261 34 19 122 92",
    "email": "fanja.ravelo@eduflow.com",
    "photo": "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=400&q=80",
    "address": "14 Rue de l'Indépendance, Mahajanga",
    "occupation": "Avocate",
    "studentIds": [
      "stu-020"
    ]
  }
];
export const seedPayments: PaymentRecord[] = [
  {
    "id": "pay-001",
    "reference": "ECO-2026-0001",
    "studentId": "stu-001",
    "classId": "cls-001",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "espèces",
    "status": "payé",
    "date": "2025-09-01",
    "note": ""
  },
  {
    "id": "pay-002",
    "reference": "ECO-2026-0002",
    "studentId": "stu-002",
    "classId": "cls-002",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "mobile_money",
    "status": "payé",
    "date": "2026-02-02",
    "note": ""
  },
  {
    "id": "pay-003",
    "reference": "ECO-2026-0003",
    "studentId": "stu-003",
    "classId": "cls-003",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "virement",
    "status": "payé",
    "date": "2025-09-03",
    "note": ""
  },
  {
    "id": "pay-004",
    "reference": "ECO-2026-0004",
    "studentId": "stu-004",
    "classId": "cls-004",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "chèque",
    "status": "en_attente",
    "date": "2026-02-04",
    "note": ""
  },
  {
    "id": "pay-005",
    "reference": "ECO-2026-0005",
    "studentId": "stu-007",
    "classId": "cls-007",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "espèces",
    "status": "payé",
    "date": "2025-09-05",
    "note": ""
  },
  {
    "id": "pay-006",
    "reference": "ECO-2026-0006",
    "studentId": "stu-010",
    "classId": "cls-003",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "mobile_money",
    "status": "payé",
    "date": "2026-02-06",
    "note": ""
  },
  {
    "id": "pay-007",
    "reference": "ECO-2026-0007",
    "studentId": "stu-013",
    "classId": "cls-006",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "virement",
    "status": "payé",
    "date": "2025-09-07",
    "note": ""
  },
  {
    "id": "pay-008",
    "reference": "ECO-2026-0008",
    "studentId": "stu-015",
    "classId": "cls-001",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "chèque",
    "status": "en_attente",
    "date": "2026-02-08",
    "note": ""
  },
  {
    "id": "pay-009",
    "reference": "ECO-2026-0009",
    "studentId": "stu-019",
    "classId": "cls-005",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "espèces",
    "status": "payé",
    "date": "2025-09-09",
    "note": ""
  },
  {
    "id": "pay-010",
    "reference": "ECO-2026-0010",
    "studentId": "stu-021",
    "classId": "cls-007",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "mobile_money",
    "status": "payé",
    "date": "2026-02-10",
    "note": ""
  },
  {
    "id": "pay-011",
    "reference": "ECO-2026-0011",
    "studentId": "stu-025",
    "classId": "cls-004",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "virement",
    "status": "payé",
    "date": "2025-09-11",
    "note": ""
  },
  {
    "id": "pay-012",
    "reference": "ECO-2026-0012",
    "studentId": "stu-028",
    "classId": "cls-007",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "chèque",
    "status": "en_attente",
    "date": "2026-02-12",
    "note": ""
  },
  {
    "id": "pay-013",
    "reference": "ECO-2026-0013",
    "studentId": "stu-031",
    "classId": "cls-003",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "espèces",
    "status": "payé",
    "date": "2025-09-13",
    "note": ""
  },
  {
    "id": "pay-014",
    "reference": "ECO-2026-0014",
    "studentId": "stu-036",
    "classId": "cls-001",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "mobile_money",
    "status": "payé",
    "date": "2026-02-14",
    "note": ""
  },
  {
    "id": "pay-015",
    "reference": "ECO-2026-0015",
    "studentId": "stu-040",
    "classId": "cls-005",
    "periodId": "S1",
    "periodLabel": "1er semestre",
    "amount": 450000,
    "method": "virement",
    "status": "payé",
    "date": "2025-09-15",
    "note": ""
  },
  {
    "id": "pay-016",
    "reference": "ECO-2026-0016",
    "studentId": "stu-001",
    "classId": "cls-001",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "mobile_money",
    "status": "payé",
    "date": "2026-06-20",
    "note": "Règlement effectué via Mobile Money"
  },
  {
    "id": "pay-017",
    "reference": "ECO-2026-0017",
    "studentId": "stu-005",
    "classId": "cls-001",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "espèces",
    "status": "payé",
    "date": "2026-06-25",
    "note": ""
  },
  {
    "id": "pay-018",
    "reference": "ECO-2026-0018",
    "studentId": "stu-009",
    "classId": "cls-003",
    "periodId": "S2",
    "periodLabel": "2e semestre",
    "amount": 450000,
    "method": "chèque",
    "status": "en_attente",
    "date": "2026-06-28",
    "note": "Chèque à l'encaissement"
  }
];
export const seedAcademicConfig: AcademicConfigRecord = {
  "periodMode": "semestre",
  "yearLabel": "2025–2026",
  "schoolName": "École Privée EduFlow",
  "tuition": {
    "S1": 450000,
    "S2": 450000
  },
  "fees": {
    "dossier": 50000,
    "inscription": 200000
  },
  "mentions": [
    {
      "min": 16,
      "label": "Très Bien"
    },
    {
      "min": 14,
      "label": "Bien"
    },
    {
      "min": 12,
      "label": "Assez Bien"
    },
    {
      "min": 10,
      "label": "Passable"
    },
    {
      "min": 0,
      "label": "Insuffisant"
    }
  ],
  "periods": [
    {
      "id": "S1",
      "label": "1er semestre",
      "start": "2025-09-01",
      "end": "2026-01-31"
    },
    {
      "id": "S2",
      "label": "2e semestre",
      "start": "2026-02-01",
      "end": "2026-07-10"
    }
  ]
};

// Phase 2 exports
export const seedTimetable: TimetableRecord[] = [
  {
    "classId": "cls-001",
    "slots": [
      {
        "id": "slot-001",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "A-12"
      },
      {
        "id": "slot-002",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "A-12"
      },
      {
        "id": "slot-003",
        "day": 1,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-004",
        "room": "A-12"
      },
      {
        "id": "slot-004",
        "day": 1,
        "start": "11:15",
        "end": "12:15",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-005",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-006",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-001",
        "room": "A-12"
      },
      {
        "id": "slot-007",
        "day": 2,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-006",
        "room": "A-12"
      },
      {
        "id": "slot-008",
        "day": 2,
        "start": "11:15",
        "end": "12:15",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-009",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-003",
        "room": "A-12"
      },
      {
        "id": "slot-010",
        "day": 3,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-011",
        "day": 3,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-001",
        "room": "A-12"
      },
      {
        "id": "slot-012",
        "day": 3,
        "start": "11:15",
        "end": "12:15",
        "subjectId": "subj-007",
        "room": "A-12"
      },
      {
        "id": "slot-013",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-004",
        "room": "A-12"
      },
      {
        "id": "slot-014",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-015",
        "day": 4,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-016",
        "day": 4,
        "start": "11:15",
        "end": "12:15",
        "subjectId": "subj-006",
        "room": "A-12"
      },
      {
        "id": "slot-017",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "A-12"
      },
      {
        "id": "slot-018",
        "day": 5,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "A-12"
      },
      {
        "id": "slot-019",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-007",
        "room": "A-12"
      },
      {
        "id": "slot-020",
        "day": 5,
        "start": "11:15",
        "end": "12:15",
        "subjectId": "subj-004",
        "room": "A-12"
      }
    ]
  },
  {
    "classId": "cls-002",
    "slots": [
      {
        "id": "slot-101",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-003",
        "room": "A-14"
      },
      {
        "id": "slot-102",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-001",
        "room": "A-14"
      },
      {
        "id": "slot-103",
        "day": 1,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-104",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-004",
        "room": "A-14"
      },
      {
        "id": "slot-105",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-106",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "A-14"
      },
      {
        "id": "slot-107",
        "day": 3,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-006",
        "room": "A-14"
      },
      {
        "id": "slot-108",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-109",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "A-14"
      },
      {
        "id": "slot-110",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-007",
        "room": "A-14"
      },
      {
        "id": "slot-111",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-001",
        "room": "A-14"
      }
    ]
  },
  {
    "classId": "cls-003",
    "slots": [
      {
        "id": "slot-201",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "B-21"
      },
      {
        "id": "slot-202",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "B-21"
      },
      {
        "id": "slot-203",
        "day": 1,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-004",
        "room": "B-21"
      },
      {
        "id": "slot-204",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-205",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-206",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "B-21"
      },
      {
        "id": "slot-207",
        "day": 3,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-006",
        "room": "B-21"
      },
      {
        "id": "slot-208",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-209",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "B-21"
      },
      {
        "id": "slot-210",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-007",
        "room": "B-21"
      },
      {
        "id": "slot-211",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-004",
        "room": "B-21"
      }
    ]
  },
  {
    "classId": "cls-004",
    "slots": [
      {
        "id": "slot-301",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-003",
        "room": "B-22"
      },
      {
        "id": "slot-302",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-001",
        "room": "B-22"
      },
      {
        "id": "slot-303",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-304",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-004",
        "room": "B-22"
      },
      {
        "id": "slot-305",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-306",
        "day": 3,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-001",
        "room": "B-22"
      },
      {
        "id": "slot-307",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-006",
        "room": "B-22"
      },
      {
        "id": "slot-308",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-309",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-007",
        "room": "B-22"
      },
      {
        "id": "slot-310",
        "day": 5,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "B-22"
      },
      {
        "id": "slot-311",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-001",
        "room": "B-22"
      }
    ]
  },
  {
    "classId": "cls-005",
    "slots": [
      {
        "id": "slot-401",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "C-31"
      },
      {
        "id": "slot-402",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "C-31"
      },
      {
        "id": "slot-403",
        "day": 1,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-404",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-004",
        "room": "C-31"
      },
      {
        "id": "slot-405",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-406",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "C-31"
      },
      {
        "id": "slot-407",
        "day": 3,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-006",
        "room": "C-31"
      },
      {
        "id": "slot-408",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-409",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "C-31"
      },
      {
        "id": "slot-410",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-007",
        "room": "C-31"
      },
      {
        "id": "slot-411",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-004",
        "room": "C-31"
      }
    ]
  },
  {
    "classId": "cls-006",
    "slots": [
      {
        "id": "slot-501",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-003",
        "room": "C-32"
      },
      {
        "id": "slot-502",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-001",
        "room": "C-32"
      },
      {
        "id": "slot-503",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-504",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-004",
        "room": "C-32"
      },
      {
        "id": "slot-505",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-506",
        "day": 3,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-001",
        "room": "C-32"
      },
      {
        "id": "slot-507",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-006",
        "room": "C-32"
      },
      {
        "id": "slot-508",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-509",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-007",
        "room": "C-32"
      },
      {
        "id": "slot-510",
        "day": 5,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "C-32"
      },
      {
        "id": "slot-511",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-001",
        "room": "C-32"
      }
    ]
  },
  {
    "classId": "cls-007",
    "slots": [
      {
        "id": "slot-601",
        "day": 1,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "C-33"
      },
      {
        "id": "slot-602",
        "day": 1,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-002",
        "room": "Labo 2"
      },
      {
        "id": "slot-603",
        "day": 1,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-004",
        "room": "C-33"
      },
      {
        "id": "slot-604",
        "day": 2,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-003",
        "room": "C-33"
      },
      {
        "id": "slot-605",
        "day": 2,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-005",
        "room": "Labo 1"
      },
      {
        "id": "slot-606",
        "day": 3,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-001",
        "room": "C-33"
      },
      {
        "id": "slot-607",
        "day": 3,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-006",
        "room": "C-33"
      },
      {
        "id": "slot-608",
        "day": 4,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-008",
        "room": "Info"
      },
      {
        "id": "slot-609",
        "day": 4,
        "start": "09:00",
        "end": "10:00",
        "subjectId": "subj-003",
        "room": "C-33"
      },
      {
        "id": "slot-610",
        "day": 5,
        "start": "08:00",
        "end": "09:00",
        "subjectId": "subj-007",
        "room": "C-33"
      },
      {
        "id": "slot-611",
        "day": 5,
        "start": "10:15",
        "end": "11:15",
        "subjectId": "subj-001",
        "room": "C-33"
      }
    ]
  }
];
export const seedAssignments: AssignmentRecord[] = [
  {
    "id": "asg-001",
    "teacherId": "tch-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-002",
    "teacherId": "tch-001",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-003",
    "teacherId": "tch-002",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-004",
    "teacherId": "tch-002",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-005",
    "teacherId": "tch-003",
    "classId": "cls-003",
    "subjectId": "subj-003",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-006",
    "teacherId": "tch-004",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-007",
    "teacherId": "tch-004",
    "classId": "cls-004",
    "subjectId": "subj-007",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-008",
    "teacherId": "tch-005",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-009",
    "teacherId": "tch-006",
    "classId": "cls-006",
    "subjectId": "subj-006",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-010",
    "teacherId": "tch-006",
    "classId": "cls-006",
    "subjectId": "subj-001",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-011",
    "teacherId": "tch-007",
    "classId": "cls-007",
    "subjectId": "subj-007",
    "isResponsible": true,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-012",
    "teacherId": "tch-009",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-013",
    "teacherId": "tch-010",
    "classId": "cls-002",
    "subjectId": "subj-005",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-014",
    "teacherId": "tch-008",
    "classId": "cls-003",
    "subjectId": "subj-008",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-015",
    "teacherId": "tch-012",
    "classId": "cls-004",
    "subjectId": "subj-007",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-016",
    "teacherId": "tch-013",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-017",
    "teacherId": "tch-002",
    "classId": "cls-005",
    "subjectId": "subj-005",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-018",
    "teacherId": "tch-014",
    "classId": "cls-006",
    "subjectId": "subj-001",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-019",
    "teacherId": "tch-015",
    "classId": "cls-007",
    "subjectId": "subj-007",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  },
  {
    "id": "asg-020",
    "teacherId": "tch-011",
    "classId": "cls-003",
    "subjectId": "subj-003",
    "isResponsible": false,
    "createdAt": "2025-09-01T08:00:00.000Z"
  }
];
export const seedConversations: ConversationRecord[] = [
  {
    "id": "conv-001",
    "participantIds": [
      "usr-004",
      "usr-002"
    ],
    "participantRoles": [
      "parent",
      "teacher"
    ],
    "studentId": "stu-001",
    "subject": "Suivi scolaire — Hery",
    "updatedAt": "2026-07-22T10:00:00.000Z"
  },
  {
    "id": "conv-002",
    "participantIds": [
      "usr-004",
      "usr-002"
    ],
    "participantRoles": [
      "parent",
      "teacher"
    ],
    "studentId": "stu-002",
    "subject": "Absences — Voahirana",
    "updatedAt": "2026-07-21T16:20:00.000Z"
  },
  {
    "id": "conv-003",
    "participantIds": [
      "usr-005",
      "usr-002"
    ],
    "participantRoles": [
      "student",
      "teacher"
    ],
    "studentId": "stu-001",
    "subject": "Question sur le devoir de maths",
    "updatedAt": "2026-07-23T08:15:00.000Z"
  }
];
export const seedMessages: MessageRecord[] = [
  {
    "id": "msg-001",
    "conversationId": "conv-001",
    "senderId": "usr-004",
    "senderRole": "parent",
    "body": "Bonjour, comment se passe le trimestre pour Hery ?",
    "createdAt": "2026-07-22T09:55:00.000Z"
  },
  {
    "id": "msg-002",
    "conversationId": "conv-001",
    "senderId": "usr-002",
    "senderRole": "teacher",
    "body": "Bonjour, Hery progresse bien en mathématiques. Je reste disponible pour un échange.",
    "createdAt": "2026-07-22T10:00:00.000Z"
  },
  {
    "id": "msg-003",
    "conversationId": "conv-002",
    "senderId": "usr-004",
    "senderRole": "parent",
    "body": "Bonjour, Voahirana a été absente lundi pour un rendez-vous médical. Est-ce noté ?",
    "createdAt": "2026-07-21T16:10:00.000Z"
  },
  {
    "id": "msg-004",
    "conversationId": "conv-002",
    "senderId": "usr-002",
    "senderRole": "teacher",
    "body": "Oui, l'absence est enregistrée et justifiée. Merci de nous avoir prévenus.",
    "createdAt": "2026-07-21T16:20:00.000Z"
  },
  {
    "id": "msg-005",
    "conversationId": "conv-003",
    "senderId": "usr-005",
    "senderRole": "student",
    "body": "Bonjour Monsieur, je n'ai pas bien compris l'exercice 3 du devoir. Pouvez-vous m'aider ?",
    "createdAt": "2026-07-23T08:00:00.000Z"
  },
  {
    "id": "msg-006",
    "conversationId": "conv-003",
    "senderId": "usr-002",
    "senderRole": "teacher",
    "body": "Bien sûr. Relis la page 42 du manuel, et regarde l'exemple 2. On en reparle en classe demain.",
    "createdAt": "2026-07-23T08:15:00.000Z"
  }
];
export const seedHomeworks: HomeworkRecord[] = [
  {
    "id": "hw-001",
    "teacherId": "tch-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "title": "Exercices chapitre 3",
    "description": "Faire les exercices 1 à 5 du manuel. Apporter le cahier demain.",
    "dueDate": "2026-07-30",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-20T10:00:00.000Z"
  },
  {
    "id": "hw-002",
    "teacherId": "tch-001",
    "classId": "cls-001",
    "subjectId": "subj-002",
    "title": "Fiche de révision — Optique",
    "description": "Compléter la fiche jointe et réviser les formules du cours.",
    "dueDate": "2026-08-05",
    "hasFile": true,
    "fileName": "fiche-optique.pdf",
    "fileDataUrl": "data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKPD4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovTWVkaWFCb3ggWzAgMCA2MTIgNzkyXQovQ29udGVudHMgNCAwIFIKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0xlbmd0aCA0NAo+PgpzdHJlYW0KQlQKL0YxIDI0IFRmCjEwMCA3MDAgVGQKKFNpZ25hbCBkZXZvaXIpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDUKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDE1IDAwMDAwIG4gCjAwMDAwMDAwNjQgMDAwMDAgbiAKMDAwMDAwMDEyMSAwMDAwMCBuIAowMDAwMDAwMjA4IDAwMDAwIG4gCnRyYWlsZXIKPDwKL1NpemUgNQovUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKMzAwCiUlRU9G",
    "createdAt": "2026-07-22T14:30:00.000Z"
  },
  {
    "id": "hw-003",
    "teacherId": "tch-001",
    "classId": "cls-001",
    "subjectId": "subj-001",
    "title": "Rédaction — La liberté",
    "description": "Rédiger un paragraphe argumenté sur le thème de la liberté (15 lignes minimum).",
    "dueDate": "2026-08-10",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-25T09:00:00.000Z"
  },
  {
    "id": "hw-004",
    "teacherId": "tch-001",
    "classId": "cls-001",
    "subjectId": "subj-003",
    "title": "Calculs algébriques",
    "description": "Exercices 12, 13 et 14 page 87 : équations du second degré.",
    "dueDate": "2026-08-12",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-28T15:20:00.000Z"
  },
  {
    "id": "hw-005",
    "teacherId": "tch-002",
    "classId": "cls-002",
    "subjectId": "subj-002",
    "title": "Chimie : tableau périodique",
    "description": "Apprendre les 20 premiers éléments et compléter la fiche distribué en classe.",
    "dueDate": "2026-08-08",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-21T11:10:00.000Z"
  },
  {
    "id": "hw-006",
    "teacherId": "tch-003",
    "classId": "cls-003",
    "subjectId": "subj-001",
    "title": "Lecture chapitre 5",
    "description": "Lire le chapitre 5 du roman étudié et préparer un résumé oral.",
    "dueDate": "2026-08-15",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-23T08:40:00.000Z"
  },
  {
    "id": "hw-007",
    "teacherId": "tch-004",
    "classId": "cls-004",
    "subjectId": "subj-004",
    "title": "Dissertation d'histoire",
    "description": "Sujet : la colonisation de Madagascar au XIXe siècle. Deux pages maximum.",
    "dueDate": "2026-08-20",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-26T13:15:00.000Z"
  },
  {
    "id": "hw-008",
    "teacherId": "tch-005",
    "classId": "cls-005",
    "subjectId": "subj-006",
    "title": "Exercices de statistiques",
    "description": "Calculer moyenne, médiane et écart type de la série donnée en cours.",
    "dueDate": "2026-08-18",
    "hasFile": true,
    "fileName": "statistiques.pdf",
    "fileDataUrl": null,
    "createdAt": "2026-07-24T10:05:00.000Z"
  },
  {
    "id": "hw-009",
    "teacherId": "tch-006",
    "classId": "cls-006",
    "subjectId": "subj-002",
    "title": "Fiche de révision semestre",
    "description": "Synthétiser les deux derniers chapitres sur une fiche A4 recto verso.",
    "dueDate": "2026-08-22",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-27T16:45:00.000Z"
  },
  {
    "id": "hw-010",
    "teacherId": "tch-007",
    "classId": "cls-007",
    "subjectId": "subj-008",
    "title": "Préparation Bac blanc",
    "description": "Traiter l'épreuve de synthèse distribuée et rapporter les copies la semaine prochaine.",
    "dueDate": "2026-08-25",
    "hasFile": false,
    "fileName": null,
    "fileDataUrl": null,
    "createdAt": "2026-07-29T09:30:00.000Z"
  }
];
export const seedHomeworkSubmissions: HomeworkSubmissionRecord[] = [];
export const seedDisciplines: DisciplineRecord[] = [
  {
    "id": "disc-001",
    "title": "Ponctualité en classe",
    "category": "Ponctualité",
    "target": "students",
    "date": "2026-09-10",
    "author": "Vie scolaire",
    "published": true,
    "description": "Tout élève doit être présent en classe avant le début du premier cours. Trois retards consécutifs non justifiés entraîneront une retenue et une notification aux parents."
  },
  {
    "id": "disc-002",
    "title": "Interdiction du téléphone portable",
    "category": "Règlement général",
    "target": "students",
    "date": "2026-09-10",
    "author": "Direction",
    "published": true,
    "description": "Le téléphone portable est strictement interdit pendant les cours et les examens. Tout appareil utilisé sera confisqué et remis aux parents."
  },
  {
    "id": "disc-003",
    "title": "Tenue et comportement en classe",
    "category": "Comportement",
    "target": "students",
    "date": "2026-09-12",
    "author": "Censeur",
    "published": true,
    "description": "Une tenue correcte et un comportement respectueux sont exigés en classe et dans l'enceinte de l'établissement. Le non-respect de ces règles sera signalé aux parents."
  },
  {
    "id": "disc-004",
    "title": "Remise des notes et assiduité",
    "category": "Assiduité",
    "target": "teachers",
    "date": "2026-09-08",
    "author": "Proviseur",
    "published": true,
    "description": "Chaque enseignant doit remettre ses notes dans les 72 heures suivant l'évaluation et signaler toute absence d'élève non justifiée auprès du secrétariat."
  },
  {
    "id": "disc-005",
    "title": "Encadrement des sorties scolaires",
    "category": "Sécurité",
    "target": "teachers",
    "date": "2026-09-08",
    "author": "Direction",
    "published": true,
    "description": "Toute sortie scolaire doit être validée par la direction et encadrée par au moins deux enseignants. Une autorisation parentale signée est obligatoire pour chaque élève."
  },
  {
    "id": "disc-006",
    "title": "Respect du règlement intérieur",
    "category": "Règlement général",
    "target": "all",
    "date": "2026-09-05",
    "author": "Direction",
    "published": true,
    "description": "L'ensemble de la communauté éducative — élèves, parents et enseignants — s'engage à respecter le règlement intérieur de l'établissement. Les manquements sont examinés par le conseil de discipline."
  }
];
export const seedNews: NewsRecord[] = [
  {
    "id": "news-001",
    "slug": "rentree-scolaire-2026",
    "title": "Rentrée scolaire 2026 : bienvenue à tous les élèves",
    "excerpt": "L'École Privée EduFlow ouvre ses portes pour une nouvelle année riche en apprentissages.",
    "content": "L'École Privée EduFlow ouvre ses portes pour une nouvelle année riche en apprentissages.\n\nPrimaires, collégiens et lycéens ont été accueillis par l'équipe pédagogique dans un campus prêt à les accompagner vers la réussite.\n\nNous souhaitons à chaque famille une excellente année scolaire.",
    "category": "Actualités",
    "date": "2026-09-07",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "author": "Direction"
  },
  {
    "id": "news-002",
    "slug": "resultats-baccalaureat-2025",
    "title": "Résultats exceptionnels au Baccalauréat 2025",
    "excerpt": "98 % de réussite pour nos terminales, un record pour l'établissement.",
    "content": "98 % de réussite pour nos terminales, un record pour l'établissement.\n\nToutes les séries (A, C, D, L, OSE) ont affiché d'excellents résultats, avec une forte proportion de mentions.\n\nFélicitations à nos élèves et à leurs enseignants.",
    "category": "Résultats",
    "date": "2025-07-20",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "author": "Proviseur"
  },
  {
    "id": "news-003",
    "slug": "olympiades-mathematiques-2026",
    "title": "Olympiades de mathématiques : 3 médailles d'or",
    "excerpt": "Nos élèves brillent au concours national de mathématiques.",
    "content": "Nos élèves brillent au concours national de mathématiques.\n\nTrois lycéens de la série C ont remporté des médailles d'or, confirmant la qualité de notre enseignement scientifique.",
    "category": "Concours",
    "date": "2026-03-15",
    "image": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    "author": "Département Sciences"
  },
  {
    "id": "news-004",
    "slug": "journee-portes-ouvertes-mars",
    "title": "Journée portes ouvertes le 15 mars",
    "excerpt": "Venez découvrir nos cycles, laboratoires et équipes pédagogiques.",
    "content": "Venez découvrir nos cycles, laboratoires et équipes pédagogiques.\n\nVisites guidées, ateliers et entretiens avec la direction seront organisés toute la journée.",
    "category": "Événements",
    "date": "2026-03-01",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "author": "Communication"
  },
  {
    "id": "news-005",
    "slug": "communique-calendrier-vacances",
    "title": "Communiqué : calendrier des vacances scolaires",
    "excerpt": "Publication officielle des dates de vacances pour l'année 2026–2027.",
    "content": "Publication officielle des dates de vacances pour l'année 2026–2027.\n\nLes familles sont invitées à consulter le calendrier scolaire disponible en téléchargement.",
    "category": "Communiqués",
    "date": "2026-08-20",
    "image": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
    "author": "Secrétariat"
  },
  {
    "id": "news-006",
    "slug": "sortie-pedagogique-parc",
    "title": "Sortie pédagogique au Parc Tsarasaotra",
    "excerpt": "Les classes de CM2 et 6ème ont découvert la biodiversité locale.",
    "content": "Les classes de CM2 et 6ème ont découvert la biodiversité locale.\n\nCette sortie s'inscrit dans notre programme d'éducation à l'environnement.",
    "category": "Sorties pédagogiques",
    "date": "2026-04-12",
    "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
    "author": "Vie scolaire"
  },
  {
    "id": "news-007",
    "slug": "semaine-culturelle-malgache",
    "title": "Semaine culturelle malgache",
    "excerpt": "Danses, chants et expositions pour célébrer notre patrimoine.",
    "content": "Danses, chants et expositions pour célébrer notre patrimoine.\n\nToute la communauté éducative a participé à cette semaine festive.",
    "category": "Événements",
    "date": "2026-05-10",
    "image": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    "author": "Clubs culturels"
  },
  {
    "id": "news-008",
    "slug": "nouveau-laboratoire-informatique",
    "title": "Nouveau laboratoire d'informatique inauguré",
    "excerpt": "40 postes équipés pour renforcer l'enseignement numérique.",
    "content": "40 postes équipés pour renforcer l'enseignement numérique.\n\nTous les cycles bénéficieront de sessions d'initiation adaptées.",
    "category": "Actualités",
    "date": "2026-02-18",
    "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    "author": "Direction"
  },
  {
    "id": "news-009",
    "slug": "tournoi-basket-victoire",
    "title": "Victoire au tournoi interscolaire de basket",
    "excerpt": "L'équipe EduFlow remporte la finale régionale.",
    "content": "L'équipe EduFlow remporte la finale régionale.\n\nBravo à nos sportifs et à leurs coachs pour cette belle performance.",
    "category": "Événements",
    "date": "2026-06-05",
    "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80",
    "author": "EPS"
  },
  {
    "id": "news-010",
    "slug": "inscriptions-2026-2027-ouvertes",
    "title": "Inscriptions 2026–2027 ouvertes",
    "excerpt": "Les familles peuvent dès à présent constituer leur dossier d'admission.",
    "content": "Les familles peuvent dès à présent constituer leur dossier d'admission.\n\nConsultez la page Inscriptions pour les conditions, documents et calendrier.",
    "category": "Communiqués",
    "date": "2026-03-01",
    "image": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    "author": "Secrétariat"
  },
  {
    "id": "news-011",
    "slug": "remise-diplomes-2025",
    "title": "Remise des diplômes 2025",
    "excerpt": "Une cérémonie émouvante pour célébrer la réussite de nos élèves.",
    "content": "Une cérémonie émouvante pour célébrer la réussite de nos élèves.\n\nParents, enseignants et anciens élèves étaient réunis pour cet événement marquant.",
    "category": "Événements",
    "date": "2025-07-25",
    "image": "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=800&q=80",
    "author": "Communication"
  },
  {
    "id": "news-012",
    "slug": "bepc-2025-excellents-resultats",
    "title": "BEPC 2025 : 97 % de réussite",
    "excerpt": "Nos collégiens confirment l'excellence du cycle collège.",
    "content": "Nos collégiens confirment l'excellence du cycle collège.\n\nFélicitations aux élèves de 3ème et à leurs professeurs.",
    "category": "Résultats",
    "date": "2025-07-15",
    "image": "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80",
    "author": "Censeur"
  }
];
export const seedNotifications: NotificationRecord[] = [
  {
    "id": "notif-001",
    "title": "Nouvel élève inscrit",
    "message": "Rakoto Hery a été inscrit en 2nde.",
    "role": "admin",
    "link": "/admin/eleves",
    "read": false,
    "type": "student",
    "createdAt": "2026-08-03T08:30:00.000Z"
  },
  {
    "id": "notif-002",
    "title": "Nouvelle note ajoutée",
    "message": "Examen de Mathématiques — Terminale.",
    "role": "parent",
    "studentIds": [
      "stu-001"
    ],
    "link": "/parent/notes",
    "read": false,
    "type": "grade",
    "createdAt": "2026-08-03T07:00:00.000Z"
  },
  {
    "id": "notif-003",
    "title": "Réunion pédagogique",
    "message": "Réunion prévue demain à 14h.",
    "role": "teacher",
    "link": "/teacher/dashboard",
    "read": true,
    "type": "info",
    "createdAt": "2026-08-02T09:00:00.000Z"
  },
  {
    "id": "notif-004",
    "title": "Ouverture des inscriptions",
    "message": "Les inscriptions 2026–2027 sont ouvertes sur le site public.",
    "role": "all",
    "link": "/inscriptions",
    "read": true,
    "type": "info",
    "createdAt": "2026-08-01T10:00:00.000Z"
  }
];
export const seedAdmissionRequests: AdmissionRequestRecord[] = [
  {
    "id": "adm-001",
    "firstName": "Tiana",
    "lastName": "Rasolofo",
    "gender": "F",
    "birthDate": "2012-04-15",
    "phone": "+261 34 55 111 22",
    "email": "tiana.rasolofo@candidat.eduflow.com",
    "parentName": "Hery Rasolofo",
    "levelRequested": "CM2",
    "exam": "CEPE",
    "year": "2025",
    "status": "admis",
    "notes": "Test d'entrée réussi, dossier complet.",
    "createdAt": "2026-03-10T08:30:00.000Z"
  },
  {
    "id": "adm-002",
    "firstName": "Mendrika",
    "lastName": "Rakoto",
    "gender": "M",
    "birthDate": "2011-11-02",
    "phone": "+261 34 55 222 33",
    "email": "mendrika.rakoto@candidat.eduflow.com",
    "parentName": "Voahangy Rakoto",
    "levelRequested": "CM2",
    "exam": "CEPE",
    "year": "2025",
    "status": "admis",
    "notes": "",
    "createdAt": "2026-03-12T09:15:00.000Z"
  },
  {
    "id": "adm-003",
    "firstName": "Onja",
    "lastName": "Razafindrakoto",
    "gender": "F",
    "birthDate": "2011-08-20",
    "phone": "+261 34 55 333 44",
    "email": "onja.razafindrakoto@candidat.eduflow.com",
    "parentName": "Mamy Razafindrakoto",
    "levelRequested": "CM2",
    "exam": "CEPE",
    "year": "2025",
    "status": "refusé",
    "notes": "Dossier incomplet.",
    "createdAt": "2026-03-15T10:00:00.000Z"
  },
  {
    "id": "adm-004",
    "firstName": "Fetra",
    "lastName": "Andrianjaka",
    "gender": "M",
    "birthDate": "2010-05-30",
    "phone": "+261 34 55 444 55",
    "email": "fetra.andrianjaka@candidat.eduflow.com",
    "parentName": "Lalao Andrianjaka",
    "levelRequested": "3ème",
    "exam": "BEPC",
    "year": "2025",
    "status": "admis",
    "notes": "",
    "createdAt": "2026-04-02T11:45:00.000Z"
  },
  {
    "id": "adm-005",
    "firstName": "Hanta",
    "lastName": "Ravelomanana",
    "gender": "F",
    "birthDate": "2010-01-12",
    "phone": "+261 34 55 555 66",
    "email": "hanta.ravelomanana@candidat.eduflow.com",
    "parentName": "Rija Ravelomanana",
    "levelRequested": "3ème",
    "exam": "BEPC",
    "year": "2025",
    "status": "en attente",
    "notes": "Entretien à planifier.",
    "createdAt": "2026-04-05T14:20:00.000Z"
  },
  {
    "id": "adm-006",
    "firstName": "Tovo",
    "lastName": "Ratsimbazafy",
    "gender": "M",
    "birthDate": "2007-09-18",
    "phone": "+261 34 55 666 77",
    "email": "tovo.ratsimbazafy@candidat.eduflow.com",
    "parentName": "Solo Ratsimbazafy",
    "levelRequested": "Terminale",
    "exam": "Baccalauréat",
    "year": "2025",
    "status": "admis",
    "notes": "Série D.",
    "createdAt": "2026-05-20T08:00:00.000Z"
  },
  {
    "id": "adm-007",
    "firstName": "Lova",
    "lastName": "Ramanantsoa",
    "gender": "F",
    "birthDate": "2007-06-25",
    "phone": "+261 34 55 777 88",
    "email": "lova.ramanantsoa@candidat.eduflow.com",
    "parentName": "Hery Ramanantsoa",
    "levelRequested": "Terminale",
    "exam": "Baccalauréat",
    "year": "2025",
    "status": "en attente",
    "notes": "Série A.",
    "createdAt": "2026-05-22T13:30:00.000Z"
  },
  {
    "id": "adm-008",
    "firstName": "Nomenjanahary",
    "lastName": "Razafy",
    "gender": "M",
    "birthDate": "2007-03-05",
    "phone": "+261 34 55 888 99",
    "email": "nomenjanahary.razafy@candidat.eduflow.com",
    "parentName": "Voahangy Razafy",
    "levelRequested": "Terminale",
    "exam": "Baccalauréat",
    "year": "2025",
    "status": "refusé",
    "notes": "Redoublement conseillé.",
    "createdAt": "2026-05-25T16:10:00.000Z"
  }
];
export const seedExamResults: ExamResultRecord[] = [
  {
    "id": "res-001",
    "exam": "CEPE",
    "year": "2025",
    "rate": "96 %",
    "mentions": "58 % de mentions",
    "published": true
  },
  {
    "id": "res-002",
    "exam": "CEPE",
    "year": "2024",
    "rate": "94 %",
    "mentions": "52 % de mentions",
    "published": true
  },
  {
    "id": "res-003",
    "exam": "BEPC",
    "year": "2025",
    "rate": "97 %",
    "mentions": "62 % de mentions",
    "published": true
  },
  {
    "id": "res-004",
    "exam": "BEPC",
    "year": "2024",
    "rate": "95 %",
    "mentions": "58 % de mentions",
    "published": true
  },
  {
    "id": "res-005",
    "exam": "Baccalauréat",
    "year": "2025",
    "rate": "98 %",
    "mentions": "71 % de mentions",
    "published": true
  },
  {
    "id": "res-006",
    "exam": "Baccalauréat",
    "year": "2024",
    "rate": "96 %",
    "mentions": "68 % de mentions",
    "published": true
  }
];
export const seedDashboardStats: any = {
  "enrollments": [
    {
      "month": "Août",
      "count": 45
    },
    {
      "month": "Sept",
      "count": 120
    },
    {
      "month": "Oct",
      "count": 38
    },
    {
      "month": "Nov",
      "count": 25
    },
    {
      "month": "Déc",
      "count": 18
    },
    {
      "month": "Jan",
      "count": 32
    },
    {
      "month": "Fév",
      "count": 28
    },
    {
      "month": "Mar",
      "count": 41
    },
    {
      "month": "Avr",
      "count": 22
    },
    {
      "month": "Mai",
      "count": 15
    },
    {
      "month": "Juin",
      "count": 10
    },
    {
      "month": "Juil",
      "count": 8
    }
  ],
  "byLevel": [
    {
      "level": "6ème",
      "count": 7
    },
    {
      "level": "5ème",
      "count": 7
    },
    {
      "level": "4ème",
      "count": 8
    },
    {
      "level": "3ème",
      "count": 7
    },
    {
      "level": "2nde",
      "count": 7
    },
    {
      "level": "1ère",
      "count": 7
    },
    {
      "level": "Terminale",
      "count": 7
    }
  ],
  "gender": [
    {
      "name": "Garçons",
      "value": 25,
      "fill": "#4f46e5"
    },
    {
      "name": "Filles",
      "value": 25,
      "fill": "#a78bfa"
    }
  ],
  "recentActivity": [
    {
      "id": 1,
      "type": "student",
      "text": "Nouvel élève inscrit : Mialy Razafy (3ème)",
      "time": "Il y a 15 min"
    },
    {
      "id": 2,
      "type": "grade",
      "text": "Nouvelle note ajoutée : Physique — Examen",
      "time": "Il y a 45 min"
    },
    {
      "id": 3,
      "type": "teacher",
      "text": "Nouvel enseignant : Claire Moreau",
      "time": "Il y a 2 h"
    },
    {
      "id": 4,
      "type": "student",
      "text": "Mise à jour profil : Tojo Ramanantsoa",
      "time": "Il y a 4 h"
    },
    {
      "id": 5,
      "type": "grade",
      "text": "Devoir de Français saisi pour la 1ère",
      "time": "Hier"
    }
  ]
};
export const seedOutbox: any[] = [];
export const seedSchool: any = {
  "name": "École Privée EduFlow",
  "shortName": "EduFlow",
  "slogan": "Accompagner chaque élève vers la réussite",
  "description": "Établissement privé d'enseignement primaire, collège et lycée à Antananarivo, engagé pour l'excellence scolaire et l'épanouissement de chaque élève.",
  "foundedYear": 2004,
  "address": "Lot II M 45, Antananarivo 101, Madagascar",
  "phone": "+261 20 22 123 45",
  "phoneSecondary": "+261 34 12 345 67",
  "email": "contact@eduflow.mg",
  "hours": "Lun — Ven : 7h30 — 17h00",
  "hoursSaturday": "Sam : 8h00 — 12h00 (accueil administratif)",
  "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.5!2d47.5079!3d-18.8792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDUyJzQ1LjEiUyA0N8KwMzAnMjguNCJF!5e0!3m2!1sfr!2smg!4v1700000000000",
  "heroImage": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=80",
  "social": {
    "facebook": "https://facebook.com",
    "instagram": "https://instagram.com",
    "youtube": "https://youtube.com",
    "linkedin": "https://linkedin.com"
  }
};
export const seedDirector: any = {
  "name": "Dr. Ravelo Hasina",
  "title": "Directrice de l'établissement",
  "photo": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  "message": "Depuis plus de 20 ans, notre établissement accompagne les élèves vers la réussite scolaire dans un environnement propice à l'apprentissage. Nous croyons en chaque enfant et nous nous engageons à lui offrir les meilleures conditions pour grandir, apprendre et réussir.",
  "signature": "Dr. Ravelo Hasina"
};
export const seedAbout: any = {
  "timeline": [
    {
      "year": "2004",
      "title": "Fondation",
      "description": "Ouverture de l'École Privée EduFlow avec les premières classes de primaire à Antananarivo."
    },
    {
      "year": "2009",
      "title": "Ouverture du collège",
      "description": "Extension du campus et lancement du cycle collège (6ème à 3ème)."
    },
    {
      "year": "2014",
      "title": "Lycée et premières séries",
      "description": "Création du lycée avec les séries A, C et D."
    },
    {
      "year": "2019",
      "title": "Modernisation",
      "description": "Inauguration des laboratoires, de la bibliothèque et de la salle informatique."
    },
    {
      "year": "2024",
      "title": "20 ans d'excellence",
      "description": "Célébration des 20 ans et lancement des séries L et OSE."
    }
  ],
  "mission": "Former des citoyens compétents, responsables et ouverts sur le monde, grâce à un enseignement de qualité et un suivi individualisé du primaire au lycée.",
  "vision": "Être une référence parmi les écoles privées d'Antananarivo, reconnue pour l'excellence académique, le bien-être des élèves et le partenariat avec les familles.",
  "values": [
    {
      "title": "Discipline",
      "description": "Un cadre clair qui favorise le respect et la concentration."
    },
    {
      "title": "Excellence",
      "description": "Viser le meilleur dans chaque parcours scolaire."
    },
    {
      "title": "Respect",
      "description": "Bienveillance envers soi, les autres et l'environnement."
    },
    {
      "title": "Innovation",
      "description": "Pédagogie active et outils numériques au service des apprentissages."
    },
    {
      "title": "Responsabilité",
      "description": "Former des élèves autonomes et engagés dans la société."
    }
  ]
};
export const seedWhyChoose: any[] = [
  {
    "id": "why-001",
    "title": "Enseignants qualifiés",
    "description": "Une équipe pédagogique expérimentée, formée et passionnée par la réussite des élèves.",
    "icon": "GraduationCap"
  },
  {
    "id": "why-002",
    "title": "Excellents résultats",
    "description": "Un taux de réussite remarquable aux examens officiels, année après année.",
    "icon": "Trophy"
  },
  {
    "id": "why-003",
    "title": "Suivi personnalisé",
    "description": "Un accompagnement individualisé pour chaque élève, en lien étroit avec les familles.",
    "icon": "HeartHandshake"
  },
  {
    "id": "why-004",
    "title": "Activités extrascolaires",
    "description": "Clubs, sport, culture et projets pour épanouir les talents hors de la salle de classe.",
    "icon": "Sparkles"
  },
  {
    "id": "why-005",
    "title": "Environnement sécurisé",
    "description": "Un campus surveillé et un cadre bienveillant pour apprendre en toute sérénité.",
    "icon": "Shield"
  },
  {
    "id": "why-006",
    "title": "Infrastructures modernes",
    "description": "Salles équipées, laboratoires, bibliothèque et espaces sportifs de qualité.",
    "icon": "Building2"
  }
];
export const seedLevels: any[] = [
  {
    "id": "level-primaire",
    "slug": "primaire",
    "name": "Primaire",
    "shortName": "Primaire",
    "icon": "BookOpen",
    "image": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    "summary": "De la CP au CM2, un enseignement fondamental pour poser des bases solides.",
    "description": "Le cycle primaire de l'École Privée EduFlow accueille les élèves de 6 à 11 ans. Nous privilégions l'apprentissage actif, la lecture, le calcul et l'éveil scientifique dans un climat bienveillant.",
    "classes": [
      {
        "code": "CP",
        "name": "Cours Préparatoire",
        "age": "6–7 ans"
      },
      {
        "code": "CE1",
        "name": "Cours Élémentaire 1",
        "age": "7–8 ans"
      },
      {
        "code": "CE2",
        "name": "Cours Élémentaire 2",
        "age": "8–9 ans"
      },
      {
        "code": "CM1",
        "name": "Cours Moyen 1",
        "age": "9–10 ans"
      },
      {
        "code": "CM2",
        "name": "Cours Moyen 2",
        "age": "10–11 ans"
      }
    ],
    "highlights": [
      "Apprentissage de la lecture et de l'écriture",
      "Mathématiques concrètes et ludiques",
      "Éveil aux sciences et à l'environnement",
      "Éducation civique et vivre-ensemble"
    ]
  },
  {
    "id": "level-college",
    "slug": "college",
    "name": "Collège",
    "shortName": "Collège",
    "icon": "School",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "summary": "De la 6ème à la 3ème, une formation complète pour préparer le brevet et le lycée.",
    "description": "Au collège, nos élèves approfondissent les disciplines fondamentales, développent leur autonomie et se préparent aux examens nationaux dans un cadre structuré et stimulant.",
    "classes": [
      {
        "code": "6ème",
        "name": "Sixième",
        "age": "11–12 ans"
      },
      {
        "code": "5ème",
        "name": "Cinquième",
        "age": "12–13 ans"
      },
      {
        "code": "4ème",
        "name": "Quatrième",
        "age": "13–14 ans"
      },
      {
        "code": "3ème",
        "name": "Troisième",
        "age": "14–15 ans"
      }
    ],
    "highlights": [
      "Programme national enrichi",
      "Orientation progressive",
      "Préparation au BEPC",
      "Projets interdisciplinaires"
    ]
  },
  {
    "id": "level-lycee",
    "slug": "lycee",
    "name": "Lycée",
    "shortName": "Lycée",
    "icon": "GraduationCap",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "summary": "Des séries adaptées aux ambitions de chaque élève pour réussir le baccalauréat.",
    "description": "Le lycée EduFlow propose plusieurs séries pour permettre à chaque élève de construire un parcours cohérent avec ses forces et ses projets d'études supérieures.",
    "classes": [
      {
        "code": "2nde",
        "name": "Seconde",
        "age": "15–16 ans"
      },
      {
        "code": "1ère",
        "name": "Première",
        "age": "16–17 ans"
      },
      {
        "code": "Terminale",
        "name": "Terminale",
        "age": "17–18 ans"
      }
    ],
    "highlights": [
      "Séries A, C, D, L et OSE",
      "Préparation intensive au bac",
      "Orientation universitaire",
      "Encadrement personnalisé"
    ]
  }
];
export const seedSeries: any[] = [
  {
    "id": "serie-a",
    "slug": "a",
    "code": "A",
    "name": "Série A",
    "subtitle": "Lettres et sciences humaines",
    "image": "https://images.unsplash.com/photo-1456513080800-b6bbe0bb4ed1?auto=format&fit=crop&w=800&q=80",
    "objectives": "Former des élèves à l'analyse littéraire, à l'expression écrite et orale, et à la compréhension des enjeux sociaux et culturels.",
    "mainSubjects": [
      "Français",
      "Histoire-Géographie",
      "Philosophie",
      "Langues vivantes",
      "Éducation civique"
    ],
    "outlets": [
      "Lettres",
      "Droit",
      "Sciences politiques",
      "Journalisme",
      "Enseignement"
    ],
    "recommendedProfile": "Élèves à l'aise à l'écrit, curieux de culture, d'histoire et de langues."
  },
  {
    "id": "serie-c",
    "slug": "c",
    "code": "C",
    "name": "Série C",
    "subtitle": "Mathématiques et sciences physiques",
    "image": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    "objectives": "Développer un raisonnement scientifique rigoureux et une maîtrise approfondie des mathématiques et de la physique.",
    "mainSubjects": [
      "Mathématiques",
      "Physique",
      "Chimie",
      "Sciences de l'ingénieur",
      "Informatique"
    ],
    "outlets": [
      "Écoles d'ingénieurs",
      "Classes préparatoires",
      "Sciences exactes",
      "Informatique"
    ],
    "recommendedProfile": "Élèves excellents en maths et physique, motivés par les défis scientifiques."
  },
  {
    "id": "serie-d",
    "slug": "d",
    "code": "D",
    "name": "Série D",
    "subtitle": "Sciences de la vie et de la Terre",
    "image": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    "objectives": "Préparer aux études médicales, biologiques et environnementales avec un socle scientifique solide.",
    "mainSubjects": [
      "SVT",
      "Physique-Chimie",
      "Mathématiques",
      "Français",
      "Anglais"
    ],
    "outlets": [
      "Médecine",
      "Pharmacie",
      "Agronomie",
      "Biologie",
      "Environnement"
    ],
    "recommendedProfile": "Élèves intéressés par le vivant, la santé et les sciences expérimentales."
  },
  {
    "id": "serie-l",
    "slug": "l",
    "code": "L",
    "name": "Série L",
    "subtitle": "Langues et littérature",
    "image": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    "objectives": "Renforcer les compétences linguistiques et littéraires pour les études en langues, communication et culture.",
    "mainSubjects": [
      "Français",
      "Anglais",
      "Langue vivante 2",
      "Littérature",
      "Philosophie"
    ],
    "outlets": [
      "Langues étrangères",
      "Traduction",
      "Communication",
      "Tourisme",
      "Relations internationales"
    ],
    "recommendedProfile": "Élèves passionnés par les langues, la lecture et la communication."
  },
  {
    "id": "serie-ose",
    "slug": "ose",
    "code": "OSE",
    "name": "Série OSE",
    "subtitle": "Organisation et sciences économiques",
    "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    "objectives": "Initier à l'économie, à la gestion et à l'organisation des entreprises pour les filières tertiaires.",
    "mainSubjects": [
      "Économie",
      "Gestion",
      "Mathématiques appliquées",
      "Droit",
      "Informatique de gestion"
    ],
    "outlets": [
      "Gestion",
      "Comptabilité",
      "Commerce",
      "Banque",
      "Administration"
    ],
    "recommendedProfile": "Élèves attirés par l'entreprise, l'économie et l'organisation."
  }
];
export const seedEvents: any[] = [
  {
    "id": "evt-001",
    "title": "Rentrée scolaire 2026–2027",
    "date": "2026-09-07",
    "time": "07h30",
    "location": "Campus principal",
    "description": "Accueil des élèves et remise des emplois du temps."
  },
  {
    "id": "evt-002",
    "title": "Journée sportive interclasses",
    "date": "2026-10-18",
    "time": "08h00",
    "location": "Terrain de sport",
    "description": "Compétitions athlétiques et esprit d'équipe."
  },
  {
    "id": "evt-003",
    "title": "Réunion des parents — 1er trimestre",
    "date": "2026-11-08",
    "time": "14h00",
    "location": "Amphithéâtre",
    "description": "Bilan pédagogique et échanges avec les enseignants."
  },
  {
    "id": "evt-004",
    "title": "Examens blancs — Terminale",
    "date": "2026-12-02",
    "time": "07h30",
    "location": "Salles d'examen",
    "description": "Simulation des épreuves du baccalauréat."
  },
  {
    "id": "evt-005",
    "title": "Journée portes ouvertes",
    "date": "2027-03-15",
    "time": "09h00",
    "location": "Ensemble du campus",
    "description": "Visite des classes, laboratoires et rencontre avec l'équipe."
  }
];
export const seedInfrastructures: any[] = [
  {
    "id": "infra-001",
    "name": "Bibliothèque",
    "description": "Plus de 8 000 ouvrages, espaces de lecture et accès numérique.",
    "image": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "infra-002",
    "name": "Laboratoire",
    "description": "Laboratoires de sciences équipés pour les travaux pratiques.",
    "image": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "infra-003",
    "name": "Salle informatique",
    "description": "40 postes modernisés pour l'initiation au numérique.",
    "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "infra-004",
    "name": "Terrain de sport",
    "description": "Terrain multisports et espaces pour l'éducation physique.",
    "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "infra-005",
    "name": "Salle de classe",
    "description": "Salles lumineuses, climatisées et adaptées au travail en groupe.",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "infra-006",
    "name": "Cantine",
    "description": "Restauration équilibrée préparée sur place chaque jour.",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
  }
];
export const seedAdministration: any[] = [
  {
    "id": "admin-001",
    "name": "Dr. Ravelo Hasina",
    "role": "Directrice",
    "photo": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    "email": "direction@eduflow.mg"
  },
  {
    "id": "admin-002",
    "name": "Prof. Andry Martin",
    "role": "Proviseur",
    "photo": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "email": "proviseur@eduflow.mg"
  },
  {
    "id": "admin-003",
    "name": "Mme. Mialy Bernard",
    "role": "Censeur",
    "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "email": "censeur@eduflow.mg"
  },
  {
    "id": "admin-004",
    "name": "M. Hery Rakoto",
    "role": "Surveillant général",
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    "email": "vie-scolaire@eduflow.mg"
  },
  {
    "id": "admin-005",
    "name": "Mme. Fanja Moreau",
    "role": "Comptable",
    "photo": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80",
    "email": "comptabilite@eduflow.mg"
  }
];
export const seedPartners: any[] = [
  {
    "id": "part-001",
    "name": "Ministère de l'Éducation Nationale",
    "logo": "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80",
    "description": "Partenaire institutionnel pour les programmes officiels."
  },
  {
    "id": "part-002",
    "name": "Université d'Antananarivo",
    "logo": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=200&q=80",
    "description": "Orientation et passerelles vers l'enseignement supérieur."
  },
  {
    "id": "part-003",
    "name": "Alliance Française",
    "logo": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=200&q=80",
    "description": "Certification linguistique et échanges culturels."
  },
  {
    "id": "part-004",
    "name": "Fondation Éducation MG",
    "logo": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=200&q=80",
    "description": "Bourses d'excellence pour les meilleurs élèves."
  }
];
export const seedOrgChart: any = {
  "nodes": [
    {
      "id": "dir",
      "label": "Directrice",
      "name": "Dr. Ravelo Hasina",
      "level": 0
    },
    {
      "id": "prov",
      "label": "Proviseur",
      "name": "Prof. Andry Martin",
      "level": 1,
      "parent": "dir"
    },
    {
      "id": "cens",
      "label": "Censeur",
      "name": "Mme. Mialy Bernard",
      "level": 1,
      "parent": "dir"
    },
    {
      "id": "sg",
      "label": "Surveillant général",
      "name": "M. Hery Rakoto",
      "level": 2,
      "parent": "cens"
    },
    {
      "id": "compt",
      "label": "Comptable",
      "name": "Mme. Fanja Moreau",
      "level": 2,
      "parent": "dir"
    },
    {
      "id": "pedago",
      "label": "Équipe pédagogique",
      "name": "Enseignants",
      "level": 2,
      "parent": "prov"
    }
  ]
};
export const seedAdmissions: any = {
  "title": "Inscriptions 2026–2027",
  "subtitle": "Les inscriptions sont ouvertes pour tous les cycles.",
  "status": "ouvertes",
  "conditions": [
    "Âge correspondant au niveau demandé",
    "Dossier complet remis avant la date limite",
    "Entretien et/ou test d'admission selon le niveau",
    "Validation par la direction pédagogique"
  ],
  "documents": [
    "Acte de naissance (copie)",
    "Bulletins scolaires des 2 dernières années",
    "Certificat de radiation (si changement d'établissement)",
    "4 photos d'identité récentes",
    "Photocopie CIN du responsable légal",
    "Carnet de vaccination à jour"
  ],
  "fees": [
    {
      "label": "Frais de dossier",
      "amount": "50 000 Ar"
    },
    {
      "label": "Frais d'inscription (annuel)",
      "amount": "200 000 Ar"
    },
    {
      "label": "Écolage mensuel — Primaire",
      "amount": "180 000 Ar"
    },
    {
      "label": "Écolage mensuel — Collège",
      "amount": "220 000 Ar"
    },
    {
      "label": "Écolage mensuel — Lycée",
      "amount": "250 000 Ar"
    }
  ],
  "calendar": [
    {
      "label": "Ouverture des inscriptions",
      "date": "2026-03-01"
    },
    {
      "label": "Tests d'admission",
      "date": "2026-05-15"
    },
    {
      "label": "Résultats d'admission",
      "date": "2026-06-01"
    },
    {
      "label": "Date limite d'inscription",
      "date": "2026-08-15"
    },
    {
      "label": "Rentrée scolaire",
      "date": "2026-09-07"
    }
  ],
  "downloadFormUrl": "/docs/fiche-inscription.pdf",
  "contactNote": "Pour toute question, contactez le secrétariat au +261 20 22 123 45."
};
export const seedSchoolLife: any = {
  "intro": "La vie scolaire à l'École Privée EduFlow favorise l'épanouissement, la discipline et l'esprit de communauté.",
  "sections": [
    {
      "id": "discipline",
      "title": "Discipline",
      "description": "Un règlement clair, appliqué avec bienveillance, pour garantir le respect et la concentration.",
      "image": "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "clubs",
      "title": "Clubs",
      "description": "Robotique, théâtre, journal, écologie, débat… 15 clubs pour développer les passions.",
      "image": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "culture",
      "title": "Activités culturelles",
      "description": "Semaine culturelle, spectacles et sorties pour célébrer le patrimoine malgache et le monde.",
      "image": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "sport",
      "title": "Sport",
      "description": "Basket, football, athlétisme et tournois interscolaires pour un corps et un esprit sains.",
      "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "biblio",
      "title": "Bibliothèque",
      "description": "Espace calme, ressources documentaires et accompagnement à la lecture.",
      "image": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "cantine",
      "title": "Cantine",
      "description": "Repas équilibrés préparés sur place, menus adaptés et hygiène rigoureuse.",
      "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "transport",
      "title": "Transport scolaire",
      "description": "Navettes depuis plusieurs quartiers d'Antananarivo (sur inscription).",
      "image": "https://images.unsplash.com/photo-1544620341-65bbaa1b3c8e?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": "infirmiere",
      "title": "Infirmerie",
      "description": "Infirmière présente en journée pour les premiers soins et le suivi santé.",
      "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
    }
  ]
};
export const seedResults: any = {
  "intro": "Nos résultats témoignent de l'engagement des élèves et de l'équipe pédagogique.",
  "examResults": [
    {
      "year": "2025",
      "exam": "BEPC",
      "rate": "97 %",
      "mentions": "62 % de mentions"
    },
    {
      "year": "2025",
      "exam": "Baccalauréat",
      "rate": "98 %",
      "mentions": "71 % de mentions"
    },
    {
      "year": "2024",
      "exam": "BEPC",
      "rate": "95 %",
      "mentions": "58 % de mentions"
    },
    {
      "year": "2024",
      "exam": "Baccalauréat",
      "rate": "96 %",
      "mentions": "68 % de mentions"
    }
  ],
  "admitted": [
    {
      "name": "Mialy Razafy",
      "destination": "Université d'Antananarivo — Médecine",
      "serie": "D"
    },
    {
      "name": "Tojo Ramanantsoa",
      "destination": "Institut Supérieur de Technologie",
      "serie": "C"
    },
    {
      "name": "Léa Dupont",
      "destination": "Alliance Française — Prépa Lettres",
      "serie": "A"
    },
    {
      "name": "Hery Andriana",
      "destination": "École de Commerce Tana",
      "serie": "OSE"
    }
  ],
  "distinctions": [
    {
      "title": "3 médailles d'or — Olympiades de mathématiques",
      "year": "2026"
    },
    {
      "title": "1ère place — Tournoi interscolaire de basket",
      "year": "2025"
    },
    {
      "title": "Prix d'excellence pédagogique — Région Analamanga",
      "year": "2025"
    }
  ]
};
export const seedCalendar: any = {
  "year": "2026–2027",
  "events": [
    {
      "id": "cal-001",
      "title": "Rentrée scolaire",
      "date": "2026-09-07",
      "type": "rentree",
      "description": "Début des cours pour tous les cycles."
    },
    {
      "id": "cal-002",
      "title": "Vacances de la Toussaint",
      "date": "2026-10-26",
      "endDate": "2026-11-02",
      "type": "vacances",
      "description": "Interruption des cours."
    },
    {
      "id": "cal-003",
      "title": "Réunion parents — Trimestre 1",
      "date": "2026-11-08",
      "type": "reunion",
      "description": "Remise des bulletins et échanges."
    },
    {
      "id": "cal-004",
      "title": "Vacances de Noël",
      "date": "2026-12-21",
      "endDate": "2027-01-05",
      "type": "vacances",
      "description": "Fermeture de l'établissement."
    },
    {
      "id": "cal-005",
      "title": "Examens blancs Terminale",
      "date": "2027-02-09",
      "endDate": "2027-02-13",
      "type": "examens",
      "description": "Simulation des épreuves du bac."
    },
    {
      "id": "cal-006",
      "title": "Vacances de Pâques",
      "date": "2027-04-05",
      "endDate": "2027-04-19",
      "type": "vacances",
      "description": "Interruption des cours."
    },
    {
      "id": "cal-007",
      "title": "Jour férié — Fête de l'Indépendance",
      "date": "2027-06-26",
      "type": "ferie",
      "description": "Établissement fermé."
    },
    {
      "id": "cal-008",
      "title": "Examens officiels",
      "date": "2027-06-15",
      "endDate": "2027-07-05",
      "type": "examens",
      "description": "BEPC et Baccalauréat."
    },
    {
      "id": "cal-009",
      "title": "Fin de l'année scolaire",
      "date": "2027-07-10",
      "type": "rentree",
      "description": "Remise des bulletins et cérémonie de clôture."
    }
  ]
};
export const seedFaq: any[] = [
  {
    "id": "faq-001",
    "question": "Comment inscrire mon enfant ?",
    "answer": "Déposez un dossier complet au secrétariat ou téléchargez la fiche d'inscription depuis la page Inscriptions. Un test et/ou un entretien pourra être organisé selon le niveau."
  },
  {
    "id": "faq-002",
    "question": "Quels sont les frais de scolarité ?",
    "answer": "Les frais comprennent un dossier, une inscription annuelle et un écolage mensuel selon le cycle (primaire, collège ou lycée). Le détail est disponible sur la page Inscriptions."
  },
  {
    "id": "faq-003",
    "question": "À partir de quel âge mon enfant peut-il être inscrit ?",
    "answer": "Le primaire accueille les élèves à partir de 6 ans (CP). Les collégiens et lycéens sont admis selon leur âge et leur parcours scolaire antérieur."
  },
  {
    "id": "faq-004",
    "question": "Quels documents fournir ?",
    "answer": "Acte de naissance, bulletins des 2 dernières années, photos d'identité, CIN du responsable légal, carnet de vaccination, et certificat de radiation le cas échéant."
  },
  {
    "id": "faq-005",
    "question": "Y a-t-il un service de transport scolaire ?",
    "answer": "Oui, des navettes desservent plusieurs quartiers d'Antananarivo. L'inscription au transport se fait séparément auprès du secrétariat."
  },
  {
    "id": "faq-006",
    "question": "Comment suivre la scolarité de mon enfant ?",
    "answer": "Les parents sont reçus lors des réunions trimestrielles. Un portail parent (Espace numérique) est en cours de déploiement pour le suivi des notes et absences."
  },
  {
    "id": "faq-007",
    "question": "Quelles séries sont proposées au lycée ?",
    "answer": "Nous proposons les séries A, C, D, L et OSE, adaptées aux différents profils et projets d'études."
  },
  {
    "id": "faq-008",
    "question": "L'école propose-t-elle une cantine ?",
    "answer": "Oui, une cantine propose des repas équilibrés préparés sur place. L'abonnement est optionnel."
  }
];
export const seedDownloads: any[] = [
  {
    "id": "dl-001",
    "title": "Règlement intérieur",
    "description": "Règles de vie et de discipline de l'établissement.",
    "fileName": "reglement-interieur.pdf",
    "url": "/docs/reglement-interieur.pdf",
    "category": "Règlement"
  },
  {
    "id": "dl-002",
    "title": "Calendrier scolaire 2026–2027",
    "description": "Dates de rentrée, vacances et examens.",
    "fileName": "calendrier-2026-2027.pdf",
    "url": "/docs/calendrier-2026-2027.pdf",
    "category": "Calendrier"
  },
  {
    "id": "dl-003",
    "title": "Brochure de présentation",
    "description": "Présentation de l'école, des cycles et des infrastructures.",
    "fileName": "brochure-eduflow.pdf",
    "url": "/docs/brochure-eduflow.pdf",
    "category": "Communication"
  },
  {
    "id": "dl-004",
    "title": "Fiche d'inscription",
    "description": "Formulaire à remplir pour candidater.",
    "fileName": "fiche-inscription.pdf",
    "url": "/docs/fiche-inscription.pdf",
    "category": "Inscription"
  },
  {
    "id": "dl-005",
    "title": "Liste des fournitures — Primaire",
    "description": "Matériel scolaire demandé pour le cycle primaire.",
    "fileName": "fournitures-primaire.pdf",
    "url": "/docs/fournitures-primaire.pdf",
    "category": "Fournitures"
  },
  {
    "id": "dl-006",
    "title": "Liste des fournitures — Collège & Lycée",
    "description": "Matériel scolaire demandé pour le secondaire.",
    "fileName": "fournitures-secondaire.pdf",
    "url": "/docs/fournitures-secondaire.pdf",
    "category": "Fournitures"
  }
];
export const seedTestimonials: any[] = [
  {
    "id": "tst-001",
    "name": "Voahirana R.",
    "role": "Parent d'élève",
    "type": "parent",
    "content": "L'école accompagne vraiment mon fils. Les enseignants sont à l'écoute et la communication avec les parents est excellente.",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  },
  {
    "id": "tst-002",
    "name": "Tojo M.",
    "role": "Élève — Terminale C",
    "type": "eleve",
    "content": "Les cours sont stimulants et les professeurs nous préparent sérieusement au bac. Je me sens prêt pour mes études.",
    "avatar": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80"
  },
  {
    "id": "tst-003",
    "name": "Mialy Andriana",
    "role": "Ancienne élève — Médecine",
    "type": "ancien",
    "content": "Grâce à EduFlow, j'ai obtenu mon bac avec mention et intégré la faculté de médecine. Une école qui marque pour la vie.",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  }
];
export const seedGallery: any[] = [
  {
    "id": "gal-001",
    "title": "Cour de récréation",
    "category": "vie-scolaire",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-002",
    "title": "Travail en classe",
    "category": "vie-scolaire",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-003",
    "title": "Match de basket",
    "category": "sport",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-004",
    "title": "Athlétisme",
    "category": "sport",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1517649763962-0c623066027b?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-005",
    "title": "Remise des diplômes",
    "category": "ceremonies",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-006",
    "title": "Cérémonie de rentrée",
    "category": "ceremonies",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-007",
    "title": "Sortie au Parc Tsarasaotra",
    "category": "excursions",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-008",
    "title": "Visite musée",
    "category": "excursions",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-009",
    "title": "Club robotique",
    "category": "clubs",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-010",
    "title": "Club théâtre",
    "category": "clubs",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-011",
    "title": "Diplômés 2025",
    "category": "remise-des-diplomes",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-012",
    "title": "Semaine culturelle malgache",
    "category": "journees-culturelles",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "gal-013",
    "title": "Présentation du campus (vidéo)",
    "category": "vie-scolaire",
    "type": "video",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    "id": "gal-014",
    "title": "Journée sportive (vidéo)",
    "category": "sport",
    "type": "video",
    "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?auto=format&fit=crop&w=800&q=80",
    "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    "id": "gal-015",
    "title": "Laboratoire de sciences",
    "category": "vie-scolaire",
    "type": "image",
    "image": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
  }
];
export const seedTeam: any[] = [
  {
    "id": "team-001",
    "name": "Jean Rakoto",
    "role": "Enseignant de Mathématiques",
    "department": "enseignants",
    "photo": "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    "bio": "15 ans d'expérience au lycée, passionné par l'accompagnement des séries C et D."
  },
  {
    "id": "team-002",
    "name": "Sophie Martin",
    "role": "Enseignante de Français",
    "department": "enseignants",
    "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    "bio": "Spécialiste de littérature et d'expression écrite au collège et lycée."
  },
  {
    "id": "team-003",
    "name": "Andry Razafy",
    "role": "Enseignant de SVT",
    "department": "enseignants",
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    "bio": "Responsable du laboratoire de sciences et des projets écologiques."
  },
  {
    "id": "team-004",
    "name": "Claire Moreau",
    "role": "Enseignante d'Anglais",
    "department": "enseignants",
    "photo": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80",
    "bio": "Prépare les élèves aux certifications linguistiques internationales."
  },
  {
    "id": "team-005",
    "name": "Hery Dupont",
    "role": "Enseignant d'Histoire-Géo",
    "department": "enseignants",
    "photo": "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=400&q=80",
    "bio": "Passionné par l'histoire de Madagascar et l'éducation civique."
  },
  {
    "id": "team-006",
    "name": "Nomena Ravelo",
    "role": "Enseignante Primaire",
    "department": "enseignants",
    "photo": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
    "bio": "Spécialisée dans l'apprentissage de la lecture au CP et CE1."
  }
];
export const seedPublicStats: any = {
  "students": 850,
  "teachers": 55,
  "rooms": 25,
  "successRate": 98,
  "clubs": 15,
  "labs": 12
};
export const seedFormations: any[] = [
  {
    "id": "form-001",
    "name": "Informatique",
    "description": "Développement web, bases de données et réseaux. Préparez-vous aux métiers du numérique.",
    "duration": "3 ans",
    "level": "Bac+3",
    "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    "icon": "Code"
  },
  {
    "id": "form-002",
    "name": "Gestion",
    "description": "Management, ressources humaines et pilotage de projets d'entreprise.",
    "duration": "2 ans",
    "level": "Bac+2",
    "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    "icon": "Briefcase"
  },
  {
    "id": "form-003",
    "name": "Marketing",
    "description": "Marketing digital, communication et stratégies commerciales.",
    "duration": "2 ans",
    "level": "Bac+2",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    "icon": "Megaphone"
  },
  {
    "id": "form-004",
    "name": "Comptabilité",
    "description": "Comptabilité générale, fiscalité et contrôle de gestion.",
    "duration": "2 ans",
    "level": "Bac+2",
    "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80",
    "icon": "Calculator"
  },
  {
    "id": "form-005",
    "name": "Langues",
    "description": "Anglais, français professionnel et initiation au malgache académique.",
    "duration": "1 an",
    "level": "Certification",
    "image": "https://images.unsplash.com/photo-1456513080800-b6bbe0bb4ed1?auto=format&fit=crop&w=600&q=80",
    "icon": "Languages"
  }
];
