import { Controller, Post } from '@nestjs/common';
import { MockDatabaseService } from './infrastructure/mock/mock-database.service';

@Controller()
export class AppController {
  constructor(private readonly db: MockDatabaseService) {}

  @Post('reset')
  async reset() {
    await this.db.reset();
    return { success: true };
  }
}