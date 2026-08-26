import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid, nowIso } from '../../common/utils/repo-utils';
import { CreateExamResultDto, UpdateExamResultDto } from './dto/exam-result.dto';
import { ExamResultRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class ExamResultsService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: { page?: number; limit?: number; search?: string }) {
    let items = [...this.db.examResults];
    items = matchSearch(items, opts.search || '', ['exam', 'year'] as (keyof ExamResultRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findOne(id: string): Promise<ExamResultRecord> {
    const r = this.db.examResults.find((x) => x.id === id);
    if (!r) throw new NotFoundError('Résultat introuvable');
    return r;
  }

  async create(dto: CreateExamResultDto): Promise<ExamResultRecord> {
    const rec: ExamResultRecord = {
      id: uid('exam'),
      exam: dto.exam,
      year: dto.year,
      rate: dto.rate,
      mentions: dto.mentions || '',
      published: dto.published ?? true,
    };
    this.db.examResults.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateExamResultDto): Promise<ExamResultRecord> {
    const idx = this.db.examResults.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Résultat introuvable');
    const updated: ExamResultRecord = {
      ...this.db.examResults[idx],
      ...(dto.exam !== undefined && { exam: dto.exam }),
      ...(dto.year !== undefined && { year: dto.year }),
      ...(dto.rate !== undefined && { rate: dto.rate }),
      ...(dto.mentions !== undefined && { mentions: dto.mentions }),
      ...(dto.published !== undefined && { published: dto.published }),
    };
    this.db.examResults[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.examResults.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Résultat introuvable');
    this.db.examResults.splice(idx, 1);
  }
}