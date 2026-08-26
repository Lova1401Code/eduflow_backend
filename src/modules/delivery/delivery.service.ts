import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { uid, nowIso } from '../../common/utils/repo-utils';

export interface OutboxRecord {
  id: string;
  channel: 'email' | 'sms';
  to: string;
  subject: string;
  body: string;
  status: string;
  createdAt: string;
}

@Injectable()
export class DeliveryService {
  constructor(private readonly db: MockDatabaseService) {}

  getAll(): OutboxRecord[] {
    return [...this.db.outbox].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  getStats() {
    const items = this.db.outbox;
    return {
      total: items.length,
      email: items.filter((i) => i.channel === 'email').length,
      sms: items.filter((i) => i.channel === 'sms').length,
    };
  }

  send(opts: { channel: string; to: string; subject?: string; body?: string }): OutboxRecord {
    const rec: OutboxRecord = {
      id: uid('out'),
      channel: opts.channel === 'sms' ? 'sms' : 'email',
      to: opts.to || '',
      subject: opts.subject || '',
      body: opts.body || '',
      status: 'envoyé',
      createdAt: nowIso(),
    };
    this.db.outbox.unshift(rec);
    return rec;
  }

  resolveRecipients(role: string, studentIds: string[] = []) {
    const studentSet = new Set(studentIds);
    if (role === 'admin' || role === 'super_admin') {
      return this.db.users.filter((u) => u.role === 'admin' || u.role === 'super_admin');
    }
    if (role === 'teacher') return this.db.users.filter((u) => u.role === 'teacher');
    if (role === 'parent') {
      return this.db.users.filter(
        (u) => u.role === 'parent' && (!studentSet.size || (u.studentIds || []).some((id) => studentSet.has(id))),
      );
    }
    if (role === 'student') {
      return this.db.users.filter(
        (u) => u.role === 'student' && (!studentSet.size || (u.studentId ? studentSet.has(u.studentId) : false)),
      );
    }
    return [];
  }

  dispatchForNotification(opts: { role: string; studentIds?: string[]; title: string; message: string; channels?: string[] }): OutboxRecord[] {
    const recipients = this.resolveRecipients(opts.role, opts.studentIds || []);
    const channels = opts.channels || ['inapp'];
    const sent: OutboxRecord[] = [];
    for (const user of recipients) {
      if (channels.includes('email') && user.email) {
        sent.push(this.send({ channel: 'email', to: user.email, subject: opts.title, body: opts.message }));
      }
      if (channels.includes('sms') && user.phone) {
        sent.push(this.send({ channel: 'sms', to: user.phone, body: opts.message }));
      }
    }
    return sent;
  }
}