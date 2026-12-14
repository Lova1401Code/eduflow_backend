import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { StudentsModule } from './modules/students/students.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { ClassesModule } from './modules/classes/classes.module';
import { SubjectsModule } from './modules/subjects/subjects.module';
import { GradesModule } from './modules/grades/grades.module';
import { AbsencesModule } from './modules/absences/absences.module';
import { ParentsModule } from './modules/parents/parents.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { TimetableModule } from './modules/timetable/timetable.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { MessagingModule } from './modules/messaging/messaging.module';
import { HomeworkModule } from './modules/homework/homework.module';
import { DisciplinesModule } from './modules/disciplines/disciplines.module';
import { NewsModule } from './modules/news/news.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AdmissionsModule } from './modules/admissions/admissions.module';
import { ExamResultsModule } from './modules/exam-results/exam-results.module';
import { AcademicConfigModule } from './modules/academic-config/academic-config.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { DeliveryModule } from './modules/delivery/delivery.module';
import { PublicModule } from './modules/public/public.module';
import { PortalModule } from './modules/portal/portal.module';
import { BulletinModule } from './modules/bulletin/bulletin.module';
import { BadgeModule } from './modules/badge/badge.module';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AiModule } from './ai/ai.module';
import { HealthModule } from './modules/health/health.module';
import { MockDatabaseModule } from './infrastructure/mock/mock-database.module';

@Module({
  imports: [
    ConfigModule.forRoot({ 
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 10 }]),
    MockDatabaseModule,
    AuthModule,
    UsersModule,
    StudentsModule,
    TeachersModule,
    ClassesModule,
    SubjectsModule,
    GradesModule,
    AbsencesModule,
    ParentsModule,
    PaymentsModule,
    TimetableModule,
    AssignmentsModule,
    MessagingModule,
    HomeworkModule,
    DisciplinesModule,
    NewsModule,
    NotificationsModule,
    AdmissionsModule,
    ExamResultsModule,
    AcademicConfigModule,
    DashboardModule,
    DeliveryModule,
    PublicModule,
    PortalModule,
    BulletinModule,
    BadgeModule,
    AiModule,
    HealthModule,
  ],
  controllers: [AppController],
})
export class AppModule {}