import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';
import { matchSearch, paginate, uid, nowIso } from '../../common/utils/repo-utils';
import { CreateNewsDto, UpdateNewsDto } from './dto/news.dto';
import { NewsRecord } from '../../infrastructure/mock/seed-data';

function slugify(text: string): string {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class NewsService {
  constructor(private readonly db: MockDatabaseService) {}

  async findMany(opts: { page?: number; limit?: number; search?: string; category?: string }) {
    let items = [...this.db.news];
    if (opts.category && opts.category !== 'Tous') {
      items = items.filter((n) => n.category === opts.category);
    }
    items = matchSearch(items, opts.search || '', ['title', 'excerpt', 'category'] as (keyof NewsRecord)[]);
    const total = items.length;
    return { items: paginate(items, opts.page || 1, opts.limit || 10).items, total };
  }

  async findBySlug(slug: string): Promise<NewsRecord | null> {
    return this.db.news.find((n) => n.slug === slug) || null;
  }

  async getRecent(limit = 4): Promise<NewsRecord[]> {
    return [...this.db.news]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  }

  async findOne(id: string): Promise<NewsRecord> {
    const n = this.db.news.find((x) => x.id === id);
    if (!n) throw new NotFoundError('Article introuvable');
    return n;
  }

  async create(dto: CreateNewsDto): Promise<NewsRecord> {
    const rec: NewsRecord = {
      id: uid('news'),
      slug: slugify(dto.title),
      title: dto.title,
      excerpt: dto.excerpt || '',
      content: dto.content || '',
      category: dto.category || 'Actualités',
      date: dto.date || new Date().toISOString().slice(0, 10),
      image: dto.image || '',
      author: dto.author || '',
    };
    this.db.news.push(rec);
    return rec;
  }

  async update(id: string, dto: UpdateNewsDto): Promise<NewsRecord> {
    const idx = this.db.news.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Article introuvable');
    const updated: NewsRecord = {
      ...this.db.news[idx],
      ...(dto.title !== undefined && { title: dto.title, slug: slugify(dto.title) }),
      ...(dto.excerpt !== undefined && { excerpt: dto.excerpt }),
      ...(dto.content !== undefined && { content: dto.content }),
      ...(dto.category !== undefined && { category: dto.category }),
      ...(dto.date !== undefined && { date: dto.date }),
      ...(dto.image !== undefined && { image: dto.image }),
      ...(dto.author !== undefined && { author: dto.author }),
    };
    this.db.news[idx] = updated;
    return updated;
  }

  async remove(id: string): Promise<void> {
    const idx = this.db.news.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundError('Article introuvable');
    this.db.news.splice(idx, 1);
  }
}