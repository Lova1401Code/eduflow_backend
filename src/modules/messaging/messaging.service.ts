import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError, ValidationError } from '../../common/domain/domain-error';
import { uid, nowIso } from '../../common/utils/repo-utils';
import { ConversationRecord, MessageRecord, UserRecord } from '../../infrastructure/mock/seed-data';

function sortConversations(list: ConversationRecord[]) {
  return [...list].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

@Injectable()
export class MessagingService {
  constructor(private readonly db: MockDatabaseService) {}

  getUserById(userId: string): UserRecord | null {
    return this.db.users.find((u) => u.id === userId) || null;
  }

  getConversationsForUser(userId: string) {
    const conversations = this.db.conversations.filter((c) => (c.participantIds || []).includes(userId));
    return sortConversations(conversations).map((conv) => {
      const convMessages = this.db.messages
        .filter((m) => m.conversationId === conv.id)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      const last = convMessages[convMessages.length - 1];
      const otherId = (conv.participantIds || []).find((id) => id !== userId);
      const other = this.db.users.find((u) => u.id === otherId);
      return {
        ...conv,
        lastMessage: last?.body || '',
        lastMessageAt: last?.createdAt || conv.updatedAt,
        otherParticipant: other
          ? { id: other.id, name: other.name, role: other.role, avatar: other.avatar }
          : null,
      };
    });
  }

  getMessages(conversationId: string): MessageRecord[] {
    return this.db.messages
      .filter((m) => m.conversationId === conversationId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  sendMessage(opts: { conversationId: string; senderId: string; senderRole: string; body: string }): MessageRecord {
    const text = String(opts.body || '').trim();
    if (!text) throw new ValidationError('Message vide');
    const message: MessageRecord = {
      id: uid('msg'),
      conversationId: opts.conversationId,
      senderId: opts.senderId,
      senderRole: opts.senderRole,
      body: text,
      createdAt: nowIso(),
    };
    this.db.messages.push(message);
    const convIdx = this.db.conversations.findIndex((c) => c.id === opts.conversationId);
    if (convIdx !== -1) {
      this.db.conversations[convIdx] = { ...this.db.conversations[convIdx], updatedAt: message.createdAt };
    }
    return message;
  }

  deleteMessage(messageId: string, requesterId: string): { success: boolean; conversationId: string } {
    const idx = this.db.messages.findIndex((m) => m.id === messageId);
    if (idx === -1) throw new NotFoundError('Message introuvable');
    if (this.db.messages[idx].senderId !== requesterId) {
      throw new ValidationError('Vous ne pouvez supprimer que vos propres messages');
    }
    const conversationId = this.db.messages[idx].conversationId;
    this.db.messages.splice(idx, 1);
    const remaining = this.db.messages
      .filter((m) => m.conversationId === conversationId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const last = remaining[remaining.length - 1];
    const convIdx = this.db.conversations.findIndex((c) => c.id === conversationId);
    if (convIdx !== -1) {
      this.db.conversations[convIdx] = {
        ...this.db.conversations[convIdx],
        updatedAt: last?.createdAt || this.db.conversations[convIdx].updatedAt,
      };
    }
    return { success: true, conversationId };
  }

  deleteConversation(conversationId: string, requesterId: string): void {
    const conv = this.db.conversations.find((c) => c.id === conversationId);
    if (!conv) throw new NotFoundError('Discussion introuvable');
    if (!(conv.participantIds || []).includes(requesterId)) {
      throw new ValidationError('Vous ne participez pas à cette discussion');
    }
    const idx = this.db.conversations.findIndex((c) => c.id === conversationId);
    this.db.conversations.splice(idx, 1);
    const remainingMessages = this.db.messages.filter((m) => m.conversationId !== conversationId);
    this.db.messages.splice(0, this.db.messages.length, ...remainingMessages);
  }

  getOrCreateConversation(opts: {
    participantIds: string[]; participantRoles: string[];
    studentId?: string | null; subject?: string;
  }): ConversationRecord {
    const sortedIds = [...opts.participantIds].sort();
    const existing = this.db.conversations.find((c) => {
      const samePeople = [...(c.participantIds || [])].sort().join(',') === sortedIds.join(',');
      const sameStudent = (c.studentId || null) === (opts.studentId || null);
      const sameSubject = (c.subject || '') === (opts.subject || '');
      return samePeople && sameStudent && sameSubject;
    });
    if (existing) return existing;
    const conv: ConversationRecord = {
      id: uid('conv'),
      participantIds: opts.participantIds,
      participantRoles: opts.participantRoles,
      studentId: opts.studentId || null,
      subject: opts.subject || 'Nouvelle discussion',
      updatedAt: nowIso(),
    };
    this.db.conversations.unshift(conv);
    return conv;
  }

  getTeacherContactsForParent(studentIds: string[]) {
    const children = this.db.students.filter((s) => studentIds.includes(s.id));
    const teacherIds = [...new Set(
      children.map((c) => this.db.classes.find((k) => k.id === c.classId)?.teacherId).filter(Boolean),
    )] as string[];
    const contacts: any[] = [];
    for (const teacherId of teacherIds) {
      const user = this.db.users.find((u) => u.teacherId === teacherId && u.role === 'teacher');
      if (!user) continue;
      const childLinks: any[] = [];
      for (const child of children) {
        const klass = this.db.classes.find((k) => k.id === child.classId);
        if (klass?.teacherId === teacherId) {
          childLinks.push({ studentId: child.id, studentName: `${child.firstName} ${child.lastName}`, className: klass.name });
        }
      }
      if (childLinks.length) {
        contacts.push({ userId: user.id, name: user.name, teacherId, children: childLinks });
      }
    }
    return contacts;
  }

  getTeacherContactForStudent(studentId: string) {
    const student = this.db.students.find((s) => s.id === studentId);
    if (!student) return null;
    const klass = this.db.classes.find((c) => c.id === student.classId);
    if (!klass?.teacherId) return null;
    const user = this.db.users.find((u) => u.teacherId === klass.teacherId && u.role === 'teacher');
    if (!user) return null;
    return {
      userId: user.id,
      name: user.name,
      teacherId: klass.teacherId,
      children: [{ studentId: student.id, studentName: `${student.firstName} ${student.lastName}`, className: klass.name }],
    };
  }

  getParentContactsForTeacher(teacherId: string) {
    const classes = this.db.classes.filter((c) => c.teacherId === teacherId);
    if (!classes.length) return [];
    const classIds = classes.map((c) => c.id);
    const students = this.db.students.filter((s) => classIds.includes(s.classId));
    const classMap = Object.fromEntries(classes.map((c) => [c.id, c.name]));
    const parentUserMap = new Map<string, UserRecord>();
    for (const user of this.db.users) {
      if (user.role !== 'parent' || !user.studentIds?.length) continue;
      for (const sid of user.studentIds) parentUserMap.set(sid, user);
    }
    const contactsMap = new Map<string, any>();
    for (const student of students) {
      const parent = parentUserMap.get(student.id);
      if (!parent) continue;
      if (!contactsMap.has(parent.id)) {
        contactsMap.set(parent.id, { userId: parent.id, name: parent.name, children: [] });
      }
      const contact = contactsMap.get(parent.id);
      if (!contact.children.some((c: any) => c.studentId === student.id)) {
        contact.children.push({
          studentId: student.id,
          studentName: `${student.firstName} ${student.lastName}`,
          className: classMap[student.classId] || student.classId,
        });
      }
    }
    return [...contactsMap.values()];
  }
}