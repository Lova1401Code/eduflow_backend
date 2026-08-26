import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateClassDto {
  @IsString() name: string;
  @IsString() level: string;
  @IsString() @IsOptional() room?: string;
  @IsString() @IsOptional() teacherId?: string | null;
  @Type(() => Number) @IsNumber() @IsOptional() capacity?: number;
}

export class UpdateClassDto {
  @IsString() @IsOptional() name?: string;
  @IsString() @IsOptional() level?: string;
  @IsString() @IsOptional() room?: string;
  @IsString() @IsOptional() teacherId?: string | null;
  @Type(() => Number) @IsNumber() @IsOptional() capacity?: number;
}

export class UpdateRoomDto {
  @IsString() room: string;
}