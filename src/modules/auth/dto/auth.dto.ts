import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail() email: string;
  @IsString() @IsNotEmpty() password: string;
}

export class UpdateProfileDto {
  @IsString() firstName?: string;
  @IsString() lastName?: string;
  @IsString() phone?: string;
  @IsString() avatar?: string;
}

export class ChangePasswordDto {
  @IsString() @IsNotEmpty() currentPassword: string;
  @IsString() @IsNotEmpty() newPassword: string;
}

export class ForgotPasswordDto {
  @IsEmail() email: string;
}

export class ResetPasswordDto {
  @IsEmail() email: string;
  @IsString() @IsNotEmpty() code: string;
  @IsString() @IsNotEmpty() newPassword: string;
}