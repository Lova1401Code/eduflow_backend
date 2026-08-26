import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { AcademicConfigRecord } from '../../infrastructure/mock/seed-data';

@Injectable()
export class AcademicConfigService {
  constructor(private readonly db: MockDatabaseService) {}

  getConfig(): AcademicConfigRecord {
    return this.db.academicConfig;
  }

  saveConfig(config: AcademicConfigRecord): AcademicConfigRecord {
    const sanitized: AcademicConfigRecord = {
      ...config,
      tuition: config.tuition && Object.keys(config.tuition).length ? config.tuition : undefined as any,
      fees: config.fees && Object.keys(config.fees).length ? config.fees : undefined as any,
      periods: (config.periods || []).map((p, i) => ({
        id: p.id || `P${i + 1}`,
        label: p.label,
        start: p.start,
        end: p.end,
      })),
      mentions: (config.mentions || []).map((m) => ({
        min: Number(m.min) || 0,
        label: m.label,
      })),
    };
    Object.assign(this.db.academicConfig, sanitized);
    return sanitized;
  }
}