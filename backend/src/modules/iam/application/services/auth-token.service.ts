import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../../domain/entities/user.entity';
import type { JwtPayload } from '../../infrastructure/strategies/jwt.strategy';

/**
 * Giriş yapan kullanıcı için JWT üretir.
 * Google girişi, e-posta ile kayıt ve e-posta ile giriş aynı token'ı üretmeli;
 * bu yüzden üretim tek bir yerde duruyor. Token'ın içeriği değişecekse sadece burası değişir.
 */
@Injectable()
export class AuthTokenService {
  constructor(private readonly jwtService: JwtService) {}

  issueFor(user: User): string {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      name: user.displayName.value,
      roles: user.roles,
      tenantId: user.primaryTenantId || undefined,
    };
    return this.jwtService.sign(payload);
  }
}
