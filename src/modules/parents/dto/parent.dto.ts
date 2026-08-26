import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateParentDto {
  @IsString() firstName: string;
  @IsString() lastName: string;
  @IsEnum(['M', 'F']) gender: string;
  @IsString() phone: string;
  @IsString() email: string;
  @IsString() @IsOptional() photo?: string;
  @IsString() @IsOptional() address?: string;
  @IsString() @IsOptional() occupation?: string;
  @IsString() @IsOptional() studentIds?: string[];
  @IsOptional() createLogin?: boolean;
}

export class UpdateParentDto {
  @IsString() @IsOptional() firstName?: string;
  @IsString() @IsOptional() lastName?: string;
  @IsEnum(['M', 'F']) @IsOptional() gender?: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() email?: string;
  @IsString() @IsOptional() photo?: string;
  @IsString() @IsOptional() address?: string;
  @IsString() @IsOptional() occupation?: string;
  @IsString() @IsOptional() studentIds?: string[];
}

export class RegisterParentDto {
  @IsString() firstName: string;
  @IsString() lastName: string;
  @IsString() email: string;
  @IsString() phone: string;
  @IsString() password: string;
  @IsString() linkCode: string;
}