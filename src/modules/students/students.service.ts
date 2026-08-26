import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { PasswordHasherService } from '../../infrastructure/security/password-hasher.service';
import { NotFoundError, ConflictError, ValidationError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid, nowIso } from '../../common/utils/repo-utils';
import { CreateStudentDto, UpdateStudentDto, RegisterStudentDto } from './dto/student.dto';
import { StudentRecord, UserRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class StudentsService {
  constructor(
    private readonly db: MockDatabaseService,
    private readonly hasher: PasswordHasherService,
  ) {}

  async findMany(opts: { page?: number; limit?: number; search?: string; classId?: string; status?: string }) {
    let items = [...this.db.students];
    if (opts.classId) items = items.filter((s) => s.classId === opts.classId);
    if (opts.status) items = items.filter((s) => s.status === opts.status);
    items = matchSearch(items, opts.search || '', ['firstName', 'lastName', 'matricule', 'email'] as (keyof StudentRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<StudentRecord> {
    const s = this.db.students.find((x) => x.id === id);
    if (!s) throw new NotFoundError('Élève introuvable');
    return s;
  }

  async getByClassIds(classIds: string[]): Promise<StudentRecord[]> {
    return this.db.students.filter((s) => classIds.includes(s.classId));
  }

  async getByIds(ids: string[]): Promise<StudentRecord[]> {
    return this.db.students.filter((s) => ids.includes(s.id));
  }

  async getByLinkCode(code: string): Promise<StudentRecord> {
    const s = this.db.students.find((x) => x.linkCode === code && x.status === 'actif');
    if (!s) throw new NotFoundError('Code de liaison invalide');
    return s;
  }

  async create(dto: CreateStudentDto): Promise<StudentRecord> {
    if (this.db.students.some((s) => s.matricule === dto.matricule)) {
      throw new ConflictError('Matricule déjà utilisé');
    }
    const rec: StudentRecord = {
      id: uid('stu'),
      matricule: dto.matricule,
      firstName: dto.firstName,
      lastName: dto.lastName,
      gender: dto.gender,
      classId: dto.classId,
      phone: dto.phone || '',
      email: dto.email || '',
      photo: dto.photo || '',
      status: dto.status || 'actif',
      birthDate: dto.birthDate || '',
      address: dto.address || '',
      enrolledAt: dto.enrolledAt || new Date().toISOString().slice(0, 10),
      linkCode: `EF-${dto.matricule}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    };
    this.db.students.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateStudentDto): Promise<StudentRecord> {
    const idx = this.db.students.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Élève introuvable');
    const s = this.db.students[idx];
    const updated: StudentRecord = {
      ...s,
      ...(dto.matricule !== undefined && { matricule: dto.matricule }),
      ...(dto.firstName !== undefined && { firstName: dto.firstName }),
      ...(dto.lastName !== undefined && { lastName: dto.lastName }),
      ...(dto.gender !== undefined && { gender: dto.gender }),
      ...(dto.classId !== undefined && { classId: dto.classId }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
      ...(dto.email !== undefined && { email: dto.email }),
      ...(dto.photo !== undefined && { photo: dto.photo }),
      ...(dto.status !== undefined && { status: dto.status }),
      ...(dto.birthDate !== undefined && { birthDate: dto.birthDate }),
      ...(dto.address !== undefined && { address: dto.address }),
      ...(dto.enrolledAt !== undefined && { enrolledAt: dto.enrolledAt }),
    };
    this.db.students[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.students.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Élève introuvable');
    this.db.students.splice(idx, 1);
  }

  async regenerateLinkCode(id: string): Promise<StudentRecord> {
    const idx = this.db.students.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Élève introuvable');
    this.db.students[idx] = {
      ...this.db.students[idx],
      linkCode: `EF-${this.db.students[idx].matricule}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    };
    return this.db.students[idx];
  }

  async registerStudent(dto: RegisterStudentDto): Promise<{ user: UserRecord }> {
    const student = this.db.students.find((s) => s.linkCode === dto.linkCode && s.status === 'actif');
    if (!student) throw new NotFoundError('Code de liaison invalide');
    if (student.email && student.email.toLowerCase() !== dto.email.toLowerCase()) {
      throw new ValidationError("L'email ne correspond pas à celui de l'élève");
    }
    if (this.db.users.some((u) => u.email.toLowerCase() === dto.email.toLowerCase())) {
      throw new ConflictError('Email déjà utilisé');
    }
    const user: UserRecord = {
      id: uid('usr'),
      email: dto.email,
      password: this.hasher.hash(dto.password),
      role: 'student',
      firstName: student.firstName,
      lastName: student.lastName,
      name: `${student.firstName} ${student.lastName}`,
      avatar: student.photo || '',
      phone: student.phone || '',
      teacherId: null,
      studentId: student.id,
    };
    this.db.users.push(user);
    return { user };
  }
}