import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError, ConflictError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid } from '../../common/utils/repo-utils';
import { CreateSubjectDto, UpdateSubjectDto } from './dto/subject.dto';
import { SubjectRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class SubjectsService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: { page?: number; limit?: number; search?: string }) {
    let items = [...this.db.subjects];
    items = matchSearch(items, opts.search || '', ['name', 'code', 'description'] as (keyof SubjectRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<SubjectRecord> {
    const s = this.db.subjects.find((x) => x.id === id);
    if (!s) throw new NotFoundError('Matière introuvable');
    return s;
  }

  async create(dto: CreateSubjectDto): Promise<SubjectRecord> {
    if (this.db.subjects.some((s) => s.code === dto.code)) {
      throw new ConflictError('Code matière déjà utilisé');
    }
    const rec: SubjectRecord = {
      id: uid('subj'),
      name: dto.name,
      code: dto.code,
      coefficient: dto.coefficient ?? 1,
      description: dto.description || '',
    };
    this.db.subjects.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateSubjectDto): Promise<SubjectRecord> {
    const idx = this.db.subjects.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Matière introuvable');
    const s = this.db.subjects[idx];
    const updated: SubjectRecord = {
      ...s,
      ...(dto.name !== undefined && { name: dto.name }),
      ...(dto.code !== undefined && { code: dto.code }),
      ...(dto.coefficient !== undefined && { coefficient: dto.coefficient }),
      ...(dto.description !== undefined && { description: dto.description }),
    };
    this.db.subjects[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.subjects.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Matière introuvable');
    this.db.subjects.splice(idx, 1);
  }
}