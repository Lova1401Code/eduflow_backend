import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateStudentDto {
  @IsString() matricule: string;
  @IsString() firstName: string;
  @IsString() lastName: string;
  @IsEnum(['M', 'F']) gender: string;
  @IsString() classId: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() email?: string;
  @IsString() @IsOptional() photo?: string;
  @IsEnum(['actif', 'inactif', 'diplômé']) @IsOptional() status?: string;
  @IsString() @IsOptional() birthDate?: string;
  @IsString() @IsOptional() address?: string;
  @IsString() @IsOptional() enrolledAt?: string;
}

export class UpdateStudentDto {
  @IsString() @IsOptional() matricule?: string;
  @IsString() @IsOptional() firstName?: string;
  @IsString() @IsOptional() lastName?: string;
  @IsEnum(['M', 'F']) @IsOptional() gender?: string;
  @IsString() @IsOptional() classId?: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() email?: string;
  @IsString() @IsOptional() photo?: string;
  @IsEnum(['actif', 'inactif', 'diplômé']) @IsOptional() status?: string;
  @IsString() @IsOptional() birthDate?: string;
  @IsString() @IsOptional() address?: string;
  @IsString() @IsOptional() enrolledAt?: string;
}

export class RegisterStudentDto {
  @IsEmail() email: string;
  @IsString() password: string;
  @IsString() linkCode: string;
}