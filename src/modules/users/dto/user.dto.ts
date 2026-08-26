import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString() firstName: string;
  @IsString() lastName: string;
  @IsEmail() email: string;
  @IsString() @IsOptional() password?: string;
  @IsEnum(['super_admin', 'admin', 'teacher', 'parent', 'student']) role: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() avatar?: string;
  @IsString() @IsOptional() teacherId?: string | null;
  @IsString() @IsOptional() studentId?: string;
  @IsString() @IsOptional() studentIds?: string[];
  @IsOptional() mustChangePassword?: boolean;
}

export class UpdateUserDto {
  @IsString() @IsOptional() firstName?: string;
  @IsString() @IsOptional() lastName?: string;
  @IsEmail() @IsOptional() email?: string;
  @IsString() @IsOptional() password?: string;
  @IsEnum(['super_admin', 'admin', 'teacher', 'parent', 'student']) @IsOptional() role?: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() avatar?: string;
  @IsString() @IsOptional() teacherId?: string | null;
  @IsString() @IsOptional() studentId?: string;
  @IsString() @IsOptional() studentIds?: string[];
  @IsOptional() mustChangePassword?: boolean;
}