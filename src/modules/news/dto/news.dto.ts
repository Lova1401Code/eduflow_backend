import { IsOptional, IsString } from 'class-validator';

export class CreateNewsDto {
  @IsString() title: string;
  @IsString() @IsOptional() excerpt?: string;
  @IsString() @IsOptional() content?: string;
  @IsString() @IsOptional() category?: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() image?: string;
  @IsString() @IsOptional() author?: string;
}

export class UpdateNewsDto {
  @IsString() @IsOptional() title?: string;
  @IsString() @IsOptional() excerpt?: string;
  @IsString() @IsOptional() content?: string;
  @IsString() @IsOptional() category?: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() image?: string;
  @IsString() @IsOptional() author?: string;
}