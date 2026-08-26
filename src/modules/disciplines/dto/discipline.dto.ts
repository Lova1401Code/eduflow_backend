import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateDisciplineDto {
  @IsString() title: string;
  @IsString() @IsOptional() category?: string;
  @IsEnum(['students', 'teachers', 'all']) @IsOptional() target?: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() author?: string;
  @IsBoolean() @IsOptional() published?: boolean;
  @IsString() @IsOptional() description?: string;
}

export class UpdateDisciplineDto {
  @IsString() @IsOptional() title?: string;
  @IsString() @IsOptional() category?: string;
  @IsEnum(['students', 'teachers', 'all']) @IsOptional() target?: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() author?: string;
  @IsBoolean() @IsOptional() published?: boolean;
  @IsString() @IsOptional() description?: string;
}