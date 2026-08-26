import { Module } from '@nestjs/common';
import { AcademicConfigService } from './academic-config.service';
import { AcademicConfigController } from './academic-config.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [AcademicConfigController],
  providers: [AcademicConfigService],
  exports: [AcademicConfigService],
})
export class AcademicConfigModule {}