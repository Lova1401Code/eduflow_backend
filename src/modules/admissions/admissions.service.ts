import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { DeliveryService } from '../delivery/delivery.service';
import { NotificationsService } from '../notifications/notifications.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { uid, nowIso } from '../../common/utils/repo-utils';
import { AdmissionRequestRecord } from '../../infrastructure/mock/seed-data';

const PENDING = 'en attente';
const ADMITTED = 'admis';
const REFUSED = 'refusé';

@Injectable()
export class AdmissionsService {
  constructor(
    private readonly db: MockDatabaseService,
    private readonly delivery: DeliveryService,
    private readonly notifications: NotificationsService,
  ) {}

  getAll(): AdmissionRequestRecord[] {
    return [...this.db.admissionRequests].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  findOne(id: string): AdmissionRequestRecord {
    const r = this.db.admissionRequests.find((x) => x.id === id);
    if (!r) throw new NotFoundError('Candidature introuvable');
    return r;
  }

  getAdmittedByExam(exam: string, year: string): AdmissionRequestRecord[] {
    return this.db.admissionRequests.filter((r) => r.status === ADMITTED && r.exam === exam && r.year === String(year));
  }

  apply(payload: Partial<AdmissionRequestRecord>): AdmissionRequestRecord {
    const rec: AdmissionRequestRecord = {
      id: uid('adm'),
      firstName: payload.firstName || '',
      lastName: payload.lastName || '',
      gender: payload.gender || '',
      birthDate: payload.birthDate || '',
      phone: payload.phone || '',
      email: payload.email || '',
      parentName: payload.parentName || '',
      levelRequested: payload.levelRequested || '',
      exam: payload.exam || '',
      year: payload.year || '',
      status: PENDING,
      notes: payload.notes || '',
      createdAt: nowIso(),
    };
    this.db.admissionRequests.unshift(rec);
    this.notifications.add({
      title: "Nouvelle demande d'inscription",
      message: `${rec.firstName} ${rec.lastName} — ${rec.exam} ${rec.year}`,
      role: 'admin',
      link: '/admin/admissions',
      type: 'admission',
    });
    return rec;
  }

  setStatus(id: string, status: string): AdmissionRequestRecord {
    const idx = this.db.admissionRequests.findIndex((r) => r.id === id);
    if (idx === -1) throw new NotFoundError('Candidature introuvable');
    this.db.admissionRequests[idx] = { ...this.db.admissionRequests[idx], status, updatedAt: nowIso() };
    const request = this.db.admissionRequests[idx];

    this.notifications.add({
      title: `Candidature ${status}`,
      message: `${request.firstName} ${request.lastName} — ${request.exam} ${request.year}`,
      role: 'admin',
      link: '/admin/admissions',
      type: 'admission',
    });

    if (status === ADMITTED) {
      const body = `Bonjour ${request.firstName} ${request.lastName},\n\nFélicitations ! Votre candidature (${request.exam} ${request.year}) a été acceptée.\nPour finaliser votre inscription, présentez-vous au secrétariat avec les documents requis.\n\nÉcole Privée EduFlow`;
      if (request.email) this.delivery.send({ channel: 'email', to: request.email, subject: 'Inscription confirmée — École Privée EduFlow', body });
      if (request.phone) this.delivery.send({ channel: 'sms', to: request.phone, body });
    } else if (status === REFUSED) {
      const body = `Bonjour ${request.firstName} ${request.lastName},\n\nNous vous remercions de l'intérêt porté à notre établissement. Après examen, votre candidature n'a pas été retenue pour cette session.\n\nÉcole Privée EduFlow`;
      if (request.email) this.delivery.send({ channel: 'email', to: request.email, subject: 'Réponse à votre candidature — EduFlow', body });
    }

    return request;
  }

  remove(id: string): void {
    const idx = this.db.admissionRequests.findIndex((r) => r.id === id);
    if (idx === -1) throw new NotFoundError('Candidature introuvable');
    this.db.admissionRequests.splice(idx, 1);
  }
}