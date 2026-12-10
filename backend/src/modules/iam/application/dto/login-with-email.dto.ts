import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginWithEmailDto {
  @ApiProperty({ example: 'ayse@ornek.com' })
  @IsEmail()
  email: string;

  // Girişte en az uzunluk kontrolü yapmıyoruz: hangi kurala uymadığını söylemek
  // saldırgana bilgi verir. Sadece boş olmasın ve absürt uzun olmasın.
  @ApiProperty({ example: 'en-az-8-karakter' })
  @IsString()
  @MinLength(1)
  @MaxLength(72)
  password: string;
}
