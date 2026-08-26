import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreateClassDto, UpdateClassDto } from './dto/class.dto';
import { ClassRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class ClassesService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: { page?: number; limit?: number; search?: string; level?: string }) {
    let items = [...this.db.classes];
    if (opts.level) items = items.filter((c) => c.level === opts.level);
    items = matchSearch(items, opts.search || '', ['name', 'room'] as (keyof ClassRecord)[]);
    const enriched = items.map((c) => ({
      ...c,
      studentCount: this.db.students.filter((s) => s.classId === c.id).length,
    }));
    const total = enriched.length;
    return { items: paginate(enriched, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<ClassRecord & { studentCount: number }> {
    const c = this.db.classes.find((x) => x.id === id);
    if (!c) throw new NotFoundError('Classe introuvable');
    return { ...c, studentCount: this.db.students.filter((s) => s.classId === c.id).length };
  }

  async getByTeacherId(teacherId: string): Promise<(ClassRecord & { studentCount: number })[]> {
    const teacherClasses = this.db.classes.filter((c) => c.teacherId === teacherId);
    return teacherClasses.map((c) => ({
      ...c,
      studentCount: this.db.students.filter((s) => s.classId === c.id).length,
    }));
  }

  async create(dto: CreateClassDto): Promise<ClassRecord> {
    const rec: ClassRecord = {
      id: uid('cls'),
      name: dto.name,
      level: dto.level,
      room: dto.room || '',
      teacherId: dto.teacherId ?? null,
      capacity: dto.capacity ?? 35,
      studentCount: 0,
    };
    this.db.classes.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateClassDto): Promise<ClassRecord> {
    const idx = this.db.classes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Classe introuvable');
    const c = this.db.classes[idx];
    const updated: ClassRecord = {
      ...c,
      ...(dto.name !== undefined && { name: dto.name }),
      ...(dto.level !== undefined && { level: dto.level }),
      ...(dto.room !== undefined && { room: dto.room }),
      ...(dto.teacherId !== undefined && { teacherId: dto.teacherId }),
      ...(dto.capacity !== undefined && { capacity: dto.capacity }),
    };
    this.db.classes[idx] = updated;
    return updated;
  }

  async updateRoom(id: string, room: string): Promise<ClassRecord> {
    const idx = this.db.classes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Classe introuvable');
    this.db.classes[idx] = { ...this.db.classes[idx], room };
    return this.db.classes[idx];
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.classes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Classe introuvable');
    this.db.classes.splice(idx, 1);
  }
}