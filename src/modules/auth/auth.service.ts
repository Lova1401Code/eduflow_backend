import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { PasswordHasherService } from '../../infrastructure/security/password-hasher.service';
import { TokenService } from '../../infrastructure/security/token.service';
import {
  UnauthorizedError, ValidationError, NotFoundError, ConflictError,
} from '../../common/domain/domain-error';
import { UserRecord } from '../../infrastructure/mock/seed-data';
import { uid, nowIso } from '../../common/utils/repo-utils';

export interface PublicUser {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
  name: string;
  avatar: string;
  phone: string;
  teacherId: string | null;
  studentId?: string;
  studentIds?: string[];
  mustChangePassword: boolean;
}

export function toPublicUser(u: UserRecord): PublicUser {
  const { password, ...rest } = u;
  return { ...rest, mustChangePassword: rest.mustChangePassword ?? false };
}

const DASHBOARD_PATHS: Record<string, string> = {
  super_admin: '/admin/dashboard',
  admin: '/admin/dashboard',
  teacher: '/teacher/dashboard',
  parent: '/parent/dashboard',
  student: '/student/dashboard',
};

interface ResetToken {
  code: string;
  email: string;
  expiresAt: number;
}

@Injectable()
export class AuthService {
  private resetTokens: Map<string, ResetToken> = new Map();

  constructor(
    private readonly db: MockDatabaseService,
    private readonly hasher: PasswordHasherService,
    private readonly tokens: TokenService,
  ) {}

  async login(email: string, password: string) {
    if (!email || !password) throw new ValidationError('Email et mot de passe requis');
    const user = this.db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) throw new UnauthorizedError('Identifiants invalides');
    if (!this.hasher.compare(password, user.password)) {
      throw new UnauthorizedError('Identifiants invalides');
    }
    const token = this.tokens.encode({ sub: user.id, role: user.role });
    const pub = toPublicUser(user);
    return {
      token,
      session: pub,
      redirectTo: DASHBOARD_PATHS[user.role] || '/login',
    };
  }

  async getProfile(userId: string): Promise<PublicUser> {
    const user = this.db.users.find((u) => u.id === userId);
    if (!user) throw new NotFoundError('Utilisateur introuvable');
    return toPublicUser(user);
  }

  async updateProfile(userId: string, updates: { firstName?: string; lastName?: string; phone?: string; avatar?: string }): Promise<PublicUser> {
    const idx = this.db.users.findIndex((u) => u.id === userId);
    if (idx === -1) throw new NotFoundError('Utilisateur introuvable');
    const user = this.db.users[idx];
    const updated: UserRecord = {
      ...user,
      ...(updates.firstName !== undefined && { firstName: updates.firstName }),
      ...(updates.lastName !== undefined && { lastName: updates.lastName }),
      ...(updates.phone !== undefined && { phone: updates.phone }),
      ...(updates.avatar !== undefined && { avatar: updates.avatar }),
    };
    if (updates.firstName || updates.lastName) {
      updated.name = `${updated.firstName} ${updated.lastName}`;
    }
    this.db.users[idx] = updated;
    return toPublicUser(updated);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<PublicUser> {
    const idx = this.db.users.findIndex((u) => u.id === userId);
    if (idx === -1) throw new NotFoundError('Utilisateur introuvable');
    const user = this.db.users[idx];
    if (!this.hasher.compare(currentPassword, user.password)) {
      throw new UnauthorizedError('Mot de passe actuel incorrect');
    }
    this.db.users[idx] = {
      ...user,
      password: this.hasher.hash(newPassword),
      mustChangePassword: false,
    };
    return toPublicUser(this.db.users[idx]);
  }

  async requestPasswordReset(email: string): Promise<{ success: boolean; code?: string }> {
    const user = this.db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: true };
    const code = String(Math.floor(100000 + Math.random() * 900000));
    this.resetTokens.set(user.id, {
      code,
      email: user.email,
      expiresAt: Date.now() + 15 * 60 * 1000,
    });
    return { success: true, code };
  }

  async resetPassword(email: string, code: string, newPassword: string): Promise<{ success: boolean }> {
    const user = this.db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) throw new NotFoundError('Utilisateur introuvable');
    const token = this.resetTokens.get(user.id);
    if (!token || token.code !== code || token.expiresAt < Date.now()) {
      throw new ValidationError('Code de réinitialisation invalide ou expiré');
    }
    const idx = this.db.users.findIndex((u) => u.id === user.id);
    this.db.users[idx] = {
      ...user,
      password: this.hasher.hash(newPassword),
      mustChangePassword: false,
    };
    this.resetTokens.delete(user.id);
    return { success: true };
  }

  async logout() {
    return;
  }
}