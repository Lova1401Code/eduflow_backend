import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreateDisciplineDto, UpdateDisciplineDto } from './dto/discipline.dto';
import { DisciplineRecord } from '../../infrastructure/mock/seed-data';

const targetsForRole = (role: string): string[] => {
  switch (role) {
    case 'teacher': return ['teachers', 'all'];
    case 'student':
    case 'parent': return ['students', 'all'];
    default: return ['students', 'teachers', 'all'];
  }
};

@Injectable()
export class DisciplinesService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: { page?: number; limit?: number; search?: string }) {
    let items = [...this.db.disciplines];
    items = matchSearch(items, opts.search || '', ['title', 'category', 'description'] as (keyof DisciplineRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async getByRole(role: string): Promise<DisciplineRecord[]> {
    const allowed = targetsForRole(role);
    return this.db.disciplines
      .filter((d) => d.published && allowed.includes(d.target))
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }

  async findOne(id: string): Promise<DisciplineRecord> {
    const d = this.db.disciplines.find((x) => x.id === id);
    if (!d) throw new NotFoundError('Règle introuvable');
    return d;
  }

  async create(dto: CreateDisciplineDto): Promise<DisciplineRecord> {
    const rec: DisciplineRecord = {
      id: uid('disc'),
      title: dto.title,
      category: dto.category || '',
      target: dto.target || 'students',
      date: dto.date || new Date().toISOString().slice(0, 10),
      author: dto.author || '',
      published: dto.published ?? true,
      description: dto.description || '',
    };
    this.db.disciplines.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateDisciplineDto): Promise<DisciplineRecord> {
    const idx = this.db.disciplines.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Règle introuvable');
    const updated: DisciplineRecord = {
      ...this.db.disciplines[idx],
      ...(dto.title !== undefined && { title: dto.title }),
      ...(dto.category !== undefined && { category: dto.category }),
      ...(dto.target !== undefined && { target: dto.target }),
      ...(dto.date !== undefined && { date: dto.date }),
      ...(dto.author !== undefined && { author: dto.author }),
      ...(dto.published !== undefined && { published: dto.published }),
      ...(dto.description !== undefined && { description: dto.description }),
    };
    this.db.disciplines[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.disciplines.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Règle introuvable');
    this.db.disciplines.splice(idx, 1);
  }
}