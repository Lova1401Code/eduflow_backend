import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateTeacherDto {
  @IsString() firstName: string;
  @IsString() lastName: string;
  @IsEnum(['M', 'F']) gender: string;
  @IsString() email: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() photo?: string;
  @IsString() @IsOptional() bio?: string;
  @IsString() @IsOptional() hireDate?: string;
  @IsString() @IsOptional() subjectIds?: string[];
}

export class UpdateTeacherDto {
  @IsString() @IsOptional() firstName?: string;
  @IsString() @IsOptional() lastName?: string;
  @IsEnum(['M', 'F']) @IsOptional() gender?: string;
  @IsString() @IsOptional() email?: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() photo?: string;
  @IsString() @IsOptional() bio?: string;
  @IsString() @IsOptional() hireDate?: string;
  @IsString() @IsOptional() subjectIds?: string[];
}