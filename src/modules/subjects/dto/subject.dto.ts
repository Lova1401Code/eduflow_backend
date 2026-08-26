import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSubjectDto {
  @IsString() name: string;
  @IsString() code: string;
  @Type(() => Number) @IsNumber() coefficient?: number;
  @IsString() @IsOptional() description?: string;
}

export class UpdateSubjectDto {
  @IsString() @IsOptional() name?: string;
  @IsString() @IsOptional() code?: string;
  @Type(() => Number) @IsNumber() @IsOptional() coefficient?: number;
  @IsString() @IsOptional() description?: string;
}