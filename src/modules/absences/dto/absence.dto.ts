import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateAbsenceDto {
  @IsString() studentId: string;
  @IsString() classId: string;
  @IsString() subjectId: string;
  @IsString() teacherId: string;
  @IsString() date: string;
  @IsString() startTime: string;
  @IsString() endTime: string;
  @IsEnum(['absent', 'retard', 'absent_journee']) status: string;
  @IsOptional() justified?: boolean;
  @IsString() @IsOptional() justification?: string | null;
  @IsString() @IsOptional() note?: string;
  @IsString() @IsOptional() attachment?: string | null;
  @IsString() @IsOptional() attachmentName?: string | null;
}

export class UpdateAbsenceDto {
  @IsString() @IsOptional() studentId?: string;
  @IsString() @IsOptional() classId?: string;
  @IsString() @IsOptional() subjectId?: string;
  @IsString() @IsOptional() teacherId?: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() startTime?: string;
  @IsString() @IsOptional() endTime?: string;
  @IsEnum(['absent', 'retard', 'absent_journee']) @IsOptional() status?: string;
  @IsOptional() justified?: boolean;
  @IsString() @IsOptional() justification?: string | null;
  @IsString() @IsOptional() note?: string;
}

export class UpdateJustificationDto {
  justified: boolean;
  @IsString() @IsOptional() justification?: string | null;
}

export class SubmitJustificationDto {
  @IsString() justification: string;
  @IsString() @IsOptional() attachment?: string | null;
  @IsString() @IsOptional() attachmentName?: string | null;
}