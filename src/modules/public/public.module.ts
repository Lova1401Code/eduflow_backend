import { Module } from '@nestjs/common';
import { PublicService } from './public.service';
import { PublicController } from './public.controller';
import { NewsModule } from '../news/news.module';
import { AdmissionsModule } from '../admissions/admissions.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule, NewsModule, AdmissionsModule],
  controllers: [PublicController],
  providers: [PublicService],
  exports: [PublicService],
})
export class PublicModule {}