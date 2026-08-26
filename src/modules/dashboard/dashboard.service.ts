import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';

@Injectable()
export class DashboardService {
  constructor(private readonly db: MockDatabaseService) {}

  getStats() {
    return this.db.dashboardStats;
  }
}