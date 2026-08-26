import { IsOptional, IsString, IsArray } from 'class-validator';

export class CreateNotificationDto {
  @IsString() title: string;
  @IsString() message: string;
  @IsString() @IsOptional() role?: string;
  @IsString() @IsOptional() link?: string;
  @IsString() @IsOptional() type?: string;
  @IsArray() @IsOptional() studentIds?: string[];
  @IsArray() @IsOptional() channels?: string[];
}

export class MarkAllReadDto {
  @IsString() role: string;
  @IsArray() @IsOptional() studentIds?: string[];
}