import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { PasswordHasherService } from '../../infrastructure/security/password-hasher.service';
import { NotFoundError, ConflictError, ValidationError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreateParentDto, UpdateParentDto, RegisterParentDto } from './dto/parent.dto';
import { ParentRecord, UserRecord } from '../../infrastructure/mock/seed-data';
import { UsersService } from '../users/users.service';

@Injectable()
export class ParentsService {
  constructor(
    private readonly db: MockDatabaseService,
    private readonly hasher: PasswordHasherService,
  ) {}

  async findMany(opts: { page?: number; limit?: number; search?: string }) {
    let items = [...this.db.parents];
    items = matchSearch(items, opts.search || '', ['firstName', 'lastName', 'email', 'phone'] as (keyof ParentRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<ParentRecord> {
    const p = this.db.parents.find((x) => x.id === id);
    if (!p) throw new NotFoundError('Parent introuvable');
    return p;
  }

  async getByStudentId(studentId: string): Promise<ParentRecord[]> {
    return this.db.parents.filter((p) => p.studentIds.includes(studentId));
  }

  async create(dto: CreateParentDto): Promise<ParentRecord> {
    if (this.db.parents.some((p) => p.email.toLowerCase() === dto.email.toLowerCase())) {
      throw new ConflictError('Email déjà utilisé');
    }
    const rec: ParentRecord = {
      id: uid('par'),
      firstName: dto.firstName,
      lastName: dto.lastName,
      gender: dto.gender,
      phone: dto.phone,
      email: dto.email,
      photo: dto.photo || '',
      address: dto.address || '',
      occupation: dto.occupation || '',
      studentIds: dto.studentIds || [],
    };
    this.db.parents.push(rec);

    if (dto.createLogin !== false) {
      const user: UserRecord = {
        id: uid('usr'),
        email: dto.email,
        password: this.hasher.hash('123456'),
        role: 'parent',
        firstName: dto.firstName,
        lastName: dto.lastName,
        name: `${dto.firstName} ${dto.lastName}`,
        avatar: dto.photo || '',
        phone: dto.phone || '',
        teacherId: null,
        studentIds: dto.studentIds || [],
        mustChangePassword: true,
      };
      this.db.users.push(user);
      rec.userId = user.id;
    }

    return rec;
  }

  async update(id: string, dto: UpdateParentDto): Promise<ParentRecord> {
    const idx = this.db.parents.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Parent introuvable');
    const p = this.db.parents[idx];
    const updated: ParentRecord = {
      ...p,
      ...(dto.firstName !== undefined && { firstName: dto.firstName }),
      ...(dto.lastName !== undefined && { lastName: dto.lastName }),
      ...(dto.gender !== undefined && { gender: dto.gender }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
      ...(dto.email !== undefined && { email: dto.email }),
      ...(dto.photo !== undefined && { photo: dto.photo }),
      ...(dto.address !== undefined && { address: dto.address }),
      ...(dto.occupation !== undefined && { occupation: dto.occupation }),
      ...(dto.studentIds !== undefined && { studentIds: dto.studentIds }),
    };
    this.db.parents[idx] = updated;

    if (p.userId) {
      const uIdx = this.db.users.findIndex((u) => u.id === p.userId);
      if (uIdx !== -1) {
        this.db.users[uIdx] = {
          ...this.db.users[uIdx],
          firstName: updated.firstName,
          lastName: updated.lastName,
          name: `${updated.firstName} ${updated.lastName}`,
          phone: updated.phone,
          ...(dto.studentIds !== undefined && { studentIds: dto.studentIds }),
        };
      }
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.parents.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Parent introuvable');
    const p = this.db.parents[idx];
    if (p.userId) {
      const uIdx = this.db.users.findIndex((u) => u.id === p.userId);
      if (uIdx !== -1) this.db.users.splice(uIdx, 1);
    }
    this.db.parents.splice(idx, 1);
  }

  async registerParent(dto: RegisterParentDto): Promise<{ user: UserRecord }> {
    const student = this.db.students.find((s) => s.linkCode === dto.linkCode && s.status === 'actif');
    if (!student) throw new NotFoundError('Code de liaison invalide');
    if (this.db.users.some((u) => u.email.toLowerCase() === dto.email.toLowerCase())) {
      throw new ConflictError('Email déjà utilisé');
    }
    const user: UserRecord = {
      id: uid('usr'),
      email: dto.email,
      password: this.hasher.hash(dto.password),
      role: 'parent',
      firstName: dto.firstName,
      lastName: dto.lastName,
      name: `${dto.firstName} ${dto.lastName}`,
      avatar: '',
      phone: dto.phone,
      teacherId: null,
      studentIds: [student.id],
    };
    this.db.users.push(user);
    return { user };
  }
}