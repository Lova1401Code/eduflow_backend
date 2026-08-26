import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { uid, nowIso } from '../../common/utils/repo-utils';
import { CreateNotificationDto, MarkAllReadDto } from './dto/notification.dto';
import { NotificationRecord } from '../../infrastructure/mock/seed-data';

const MAX_NOTIFICATIONS = 50;

@Injectable()
export class NotificationsService {
  constructor(private readonly db: MockDatabaseService) {}

  getAll(): NotificationRecord[] {
    return [...this.db.notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  getForRole(role: string, studentIds: string[] = []): NotificationRecord[] {
    const studentSet = new Set(studentIds);
    return this.getAll().filter((n) => {
      if (n.role !== 'all' && n.role !== role) return false;
      if (n.studentIds && n.studentIds.length) {
        return n.studentIds.some((id) => studentSet.has(id));
      }
      return true;
    });
  }

  unreadCount(role: string, studentIds: string[] = []): number {
    return this.getForRole(role, studentIds).filter((n) => !n.read).length;
  }

  add(dto: CreateNotificationDto): NotificationRecord {
    const rec: NotificationRecord = {
      id: uid('notif'),
      title: dto.title,
      message: dto.message,
      role: dto.role || 'all',
      link: dto.link || '',
      type: dto.type || 'info',
      read: false,
      ...(dto.studentIds && dto.studentIds.length ? { studentIds: dto.studentIds } : {}),
      createdAt: nowIso(),
    };
    this.db.notifications.unshift(rec);
    if (this.db.notifications.length > MAX_NOTIFICATIONS) {
      const trimmed = this.db.notifications.slice(0, MAX_NOTIFICATIONS);
      this.db.notifications.splice(0, this.db.notifications.length, ...trimmed);
    }
    return rec;
  }

  markAsRead(id: string): void {
    const n = this.db.notifications.find((x) => x.id === id);
    if (n) n.read = true;
  }

  markAllRead(dto: MarkAllReadDto): void {
    const studentSet = new Set(dto.studentIds || []);
    for (const n of this.db.notifications) {
      if (n.read) continue;
      if (n.role !== 'all' && n.role !== dto.role) continue;
      if (n.studentIds && n.studentIds.length) {
        if (!n.studentIds.some((id) => studentSet.has(id))) continue;
      }
      n.read = true;
    }
  }
}