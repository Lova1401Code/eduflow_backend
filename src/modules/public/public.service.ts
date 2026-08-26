import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';

@Injectable()
export class PublicService {
  constructor(private readonly db: MockDatabaseService) {}

  getSchool() { return this.db.school; }
  getDirector() { return this.db.director; }
  getWhyChoose() { return this.db.whyChoose; }
  getLevels() { return this.db.levels; }
  getLevelBySlug(slug: string) {
    const level = this.db.levels.find((l: any) => l.slug === slug);
    if (!level) throw new NotFoundError('Cycle introuvable');
    return level;
  }
  getSeries() { return this.db.series; }
  getSerieBySlug(slug: string) {
    const serie = this.db.series.find((s: any) => s.slug === slug);
    if (!serie) throw new NotFoundError('Série introuvable');
    return serie;
  }
  getEvents() { return this.db.events; }
  getInfrastructures() { return this.db.infrastructures; }
  getAdministration() { return this.db.administration; }
  getPartners() { return this.db.partners; }
  getOrgChart() { return this.db.orgChart; }
  getAbout() { return this.db.about; }
  getAdmissions() { return this.db.admissions; }
  getSchoolLife() { return this.db.schoolLife; }

  getResults() {
    const published = this.db.examResults.filter((r) => r.published);
    const admittedByExam: Record<string, Record<string, any[]>> = {};
    for (const r of published) {
      admittedByExam[r.exam] = admittedByExam[r.exam] || {};
      admittedByExam[r.exam][r.year] = this.db.admissionRequests.filter(
        (a) => a.status === 'admis' && a.exam === r.exam && a.year === String(r.year),
      );
    }
    return { ...this.db.results, examResults: published, admittedByExam };
  }

  getCalendar() { return this.db.calendar; }
  getFaq() { return this.db.faq; }
  getDownloads() { return this.db.downloads; }
  getTestimonials() { return this.db.testimonials; }
  getGallery() { return this.db.gallery; }
  getTeam() { return this.db.team; }
  getDashboardStats() { return this.db.dashboardStats; }
  getNotifications() { return this.db.notifications; }

  getPublicStats() {
    const students = this.db.students.length;
    const teachers = this.db.teachers.length;
    const rooms = new Set(this.db.classes.map((c) => c.room).filter(Boolean)).size;
    const published = this.db.examResults.filter((r) => r.published);
    const rates = published.map((r) => parseInt(String(r.rate).replace(/[^\d]/g, ''), 10) || 0);
    const successRate = rates.length
      ? Math.round(rates.reduce((a, b) => a + b, 0) / rates.length)
      : this.db.publicStats.successRate;
    return {
      ...this.db.publicStats,
      students,
      teachers,
      rooms: rooms || this.db.publicStats.rooms,
      successRate,
    };
  }

  submitContact(payload: any) {
    return { success: true, message: 'Message envoyé avec succès' };
  }

  submitAdmission(payload: any) {
    // delegates to AdmissionsService via the controller
    return { success: true, message: "Demande d'inscription enregistrée" };
  }
}