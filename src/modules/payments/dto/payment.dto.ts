import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePaymentDto {
  @IsString() studentId: string;
  @IsString() classId: string;
  @IsString() @IsOptional() periodId?: string;
  @IsString() @IsOptional() periodLabel?: string;
  @Type(() => Number) @IsNumber() amount: number;
  @IsEnum(['espèces', 'mobile_money', 'virement', 'chèque']) method: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() note?: string;
  @IsString() @IsOptional() transactionRef?: string;
  @IsString() @IsOptional() operator?: string;
  @IsString() @IsOptional() phone?: string;
  @IsString() @IsOptional() type?: string;
}

export class InitiatePaymentDto {
  @IsString() studentId: string;
  @IsString() classId: string;
  @IsString() periodId: string;
  @IsString() periodLabel: string;
  @Type(() => Number) @IsNumber() amount: number;
  @IsEnum(['espèces', 'mobile_money', 'virement', 'chèque']) method: string;
  @IsString() @IsOptional() transactionRef?: string;
  @IsString() @IsOptional() operator?: string;
  @IsString() @IsOptional() phone?: string;
}

export class UpdatePaymentDto {
  @IsString() @IsOptional() studentId?: string;
  @IsString() @IsOptional() classId?: string;
  @IsString() @IsOptional() periodId?: string;
  @IsString() @IsOptional() periodLabel?: string;
  @Type(() => Number) @IsNumber() @IsOptional() amount?: number;
  @IsEnum(['espèces', 'mobile_money', 'virement', 'chèque']) @IsOptional() method?: string;
  @IsEnum(['payé', 'en_attente']) @IsOptional() status?: string;
  @IsString() @IsOptional() date?: string;
  @IsString() @IsOptional() note?: string;
  @IsString() @IsOptional() transactionRef?: string;
  @IsString() @IsOptional() operator?: string;
  @IsString() @IsOptional() phone?: string;
}