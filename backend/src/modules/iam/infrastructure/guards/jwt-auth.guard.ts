// src/modules/iam/infrastructure/guards/jwt-auth.guard.ts
import { Injectable, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { IS_PUBLIC_KEY } from 'src/shared/decorators/public.decorator';

type Request = { headers?: Record<string, string | undefined> };

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      // Herkese açık route'ta giriş şart değil, ama token geldiyse kullanıcıyı tanı
      // (ör. GET /communities "üyesi misin" bilgisini doldurabilsin). Geçersiz ya da
      // süresi dolmuş token hata değil: istek anonim olarak devam eder.
      const request = context.switchToHttp().getRequest<Request>();
      if (request.headers?.authorization) {
        try {
          await (super.canActivate(context) as Promise<boolean>);
        } catch {
          // anonim devam
        }
      }
      return true;
    }

    return (await super.canActivate(context)) as boolean;
  }
}
