import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterWithEmailDto {
  @ApiProperty({ example: 'ayse@ornek.com' })
  @IsEmail({}, { message: 'Geçerli bir e-posta adresi girin' })
  email: string;

  @ApiProperty({ example: 'Ayşe Yılmaz', minLength: 2, maxLength: 50 })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  displayName: string;

  // 72: bcrypt 72 bayttan uzun şifrelerin geri kalanını yok sayar.
  @ApiProperty({ example: 'en-az-8-karakter', minLength: 8, maxLength: 72 })
  @IsString()
  @MinLength(8, { message: 'Şifre en az 8 karakter olmalı' })
  @MaxLength(72)
  password: string;
}
