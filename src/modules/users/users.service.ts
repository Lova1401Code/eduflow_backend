import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { PasswordHasherService } from '../../infrastructure/security/password-hasher.service';
import { toPublicUser, PublicUser } from '../auth/auth.service';
import { ConflictError, NotFoundError, UnauthorizedError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid, nowIso } from '../../common/utils/repo-utils';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { UserRecord } from '../../infrastructure/mock/seed-data';
import { RequestUser } from '../../common/guards/jwt-auth.guard';
import { isSuperAdmin } from '../../common/rbac/rbac';

@Injectable()
export class UsersService {
  constructor(
    private readonly db: MockDatabaseService,
    private readonly hasher: PasswordHasherService,
  ) {}

  private isEmailUnique(email: string, excludeId?: string): boolean {
    return !this.db.users.some((u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== excludeId);
  }

  async findMany(opts: { page?: number; limit?: number; search?: string; role?: string }) {
    let items = [...this.db.users];
    if (opts.role) items = items.filter((u) => u.role === opts.role);
    items = matchSearch(items, opts.search || '', ['firstName', 'lastName', 'email', 'name'] as (keyof UserRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items.map(toPublicUser), total };
  }

  async findOne(id: string): Promise<PublicUser> {
    const user = this.db.users.find((u) => u.id === id);
    if (!user) throw new NotFoundError('Utilisateur introuvable');
    return toPublicUser(user);
  }

  async create(actor: RequestUser, dto: CreateUserDto): Promise<PublicUser> {
    if (!isSuperAdmin(actor)) throw new UnauthorizedError('Réservé au super admin', true);
    if (!this.isEmailUnique(dto.email)) throw new ConflictError('Email déjà utilisé');
    const ts = nowIso();
    const user: UserRecord = {
      id: uid('usr'),
      email: dto.email,
      password: this.hasher.hash(dto.password || '123456'),
      role: dto.role as UserRecord['role'],
      firstName: dto.firstName,
      lastName: dto.lastName,
      name: `${dto.firstName} ${dto.lastName}`,
      avatar: dto.avatar || '',
      phone: dto.phone || '',
      teacherId: dto.teacherId ?? null,
      ...(dto.studentId && { studentId: dto.studentId }),
      ...(dto.studentIds && { studentIds: dto.studentIds }),
      mustChangePassword: dto.mustChangePassword ?? !!(dto.password && dto.password === '123456'),
    };
    this.db.users.push(user);
    return toPublicUser(user);
  }

  async update(actor: RequestUser, id: string, dto: UpdateUserDto): Promise<PublicUser> {
    if (!isSuperAdmin(actor)) throw new UnauthorizedError('Réservé au super admin', true);
    const idx = this.db.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new NotFoundError('Utilisateur introuvable');
    if (dto.email && !this.isEmailUnique(dto.email, id)) throw new ConflictError('Email déjà utilisé');
    const user = this.db.users[idx];
    const updated: UserRecord = {
      ...user,
      ...(dto.firstName !== undefined && { firstName: dto.firstName }),
      ...(dto.lastName !== undefined && { lastName: dto.lastName }),
      ...(dto.email !== undefined && { email: dto.email }),
      ...(dto.role !== undefined && { role: dto.role as UserRecord['role'] }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
      ...(dto.avatar !== undefined && { avatar: dto.avatar }),
      ...(dto.teacherId !== undefined && { teacherId: dto.teacherId }),
      ...(dto.studentId !== undefined && { studentId: dto.studentId }),
      ...(dto.studentIds !== undefined && { studentIds: dto.studentIds }),
      ...(dto.mustChangePassword !== undefined && { mustChangePassword: dto.mustChangePassword }),
      ...(dto.password && { password: this.hasher.hash(dto.password) }),
    };
    if (dto.firstName || dto.lastName) updated.name = `${updated.firstName} ${updated.lastName}`;
    this.db.users[idx] = updated;
    return toPublicUser(updated);
  }

  async remove(actor: RequestUser, id: string): Promise<void> {
    if (!isSuperAdmin(actor)) throw new UnauthorizedError('Réservé au super admin', true);
    if (id === actor.id) throw new UnauthorizedError('Impossible de se supprimer soi-même', true);
    const idx = this.db.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new NotFoundError('Utilisateur introuvable');
    this.db.users.splice(idx, 1);
  }

  async resetPassword(actor: RequestUser, id: string): Promise<{ tempPassword: string }> {
    if (!isSuperAdmin(actor)) throw new UnauthorizedError('Réservé au super admin', true);
    const idx = this.db.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new NotFoundError('Utilisateur introuvable');
    const temp = Math.random().toString(36).slice(2, 10);
    this.db.users[idx] = {
      ...this.db.users[idx],
      password: this.hasher.hash(temp),
      mustChangePassword: true,
    };
    return { tempPassword: temp };
  }
}