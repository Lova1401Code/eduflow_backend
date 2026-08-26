import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateGradeDto {
  @IsString() studentId: string;
  @IsString() classId: string;
  @IsString() subjectId: string;
  @IsString() teacherId: string;
  @IsEnum(['devoir', 'interrogation', 'examen']) type: string;
  @Type(() => Number) @IsNumber() score: number;
  @Type(() => Number) @IsNumber() @IsOptional() coefficient?: number;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() comment?: string;
}

export class UpdateGradeDto {
  @IsString() @IsOptional() studentId?: string;
  @IsString() @IsOptional() classId?: string;
  @IsString() @IsOptional() subjectId?: string;
  @IsString() @IsOptional() teacherId?: string;
  @IsEnum(['devoir', 'interrogation', 'examen']) @IsOptional() type?: string;
  @Type(() => Number) @IsNumber() @IsOptional() score?: number;
  @Type(() => Number) @IsNumber() @IsOptional() coefficient?: number;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() comment?: string;
}