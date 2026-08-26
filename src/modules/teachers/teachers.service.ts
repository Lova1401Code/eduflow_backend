import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError, ConflictError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreateTeacherDto, UpdateTeacherDto } from './dto/teacher.dto';
import { TeacherRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class TeachersService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: { page?: number; limit?: number; search?: string; subjectId?: string }) {
    let items = [...this.db.teachers];
    if (opts.subjectId) items = items.filter((t) => t.subjectIds.includes(opts.subjectId!));
    items = matchSearch(items, opts.search || '', ['firstName', 'lastName', 'email'] as (keyof TeacherRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<TeacherRecord> {
    const t = this.db.teachers.find((x) => x.id === id);
    if (!t) throw new NotFoundError('Enseignant introuvable');
    return t;
  }

  async create(dto: CreateTeacherDto): Promise<TeacherRecord> {
    if (this.db.teachers.some((t) => t.email.toLowerCase() === dto.email.toLowerCase())) {
      throw new ConflictError('Email déjà utilisé');
    }
    const rec: TeacherRecord = {
      id: uid('tch'),
      firstName: dto.firstName,
      lastName: dto.lastName,
      gender: dto.gender,
      email: dto.email,
      phone: dto.phone || '',
      subjectIds: dto.subjectIds || [],
      photo: dto.photo || '',
      bio: dto.bio || '',
      hireDate: dto.hireDate || new Date().toISOString().slice(0, 10),
    };
    this.db.teachers.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateTeacherDto): Promise<TeacherRecord> {
    const idx = this.db.teachers.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Enseignant introuvable');
    const t = this.db.teachers[idx];
    const updated: TeacherRecord = {
      ...t,
      ...(dto.firstName !== undefined && { firstName: dto.firstName }),
      ...(dto.lastName !== undefined && { lastName: dto.lastName }),
      ...(dto.gender !== undefined && { gender: dto.gender }),
      ...(dto.email !== undefined && { email: dto.email }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
      ...(dto.photo !== undefined && { photo: dto.photo }),
      ...(dto.bio !== undefined && { bio: dto.bio }),
      ...(dto.hireDate !== undefined && { hireDate: dto.hireDate }),
      ...(dto.subjectIds !== undefined && { subjectIds: dto.subjectIds }),
    };
    this.db.teachers[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.teachers.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Enseignant introuvable');
    this.db.teachers.splice(idx, 1);
  }
}