import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateExamResultDto {
  @IsString() exam: string;
  @IsString() year: string;
  @IsString() rate: string;
  @IsString() @IsOptional() mentions?: string;
  @IsBoolean() @IsOptional() published?: boolean;
}

export class UpdateExamResultDto {
  @IsString() @IsOptional() exam?: string;
  @IsString() @IsOptional() year?: string;
  @IsString() @IsOptional() rate?: string;
  @IsString() @IsOptional() mentions?: string;
  @IsBoolean() @IsOptional() published?: boolean;
}