import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { GoogleAuthGuard } from '../../infrastructure/guards/google-auth.guard';
import { RegisterUserCommand } from '../../application/commands/register-user/register-user.command';
import { RegisterWithEmailCommand } from '../../application/commands/register-with-email/register-with-email.command';
import { LoginWithEmailCommand } from '../../application/commands/login-with-email/login-with-email.command';
import { RegisterWithEmailDto } from '../../application/dto/register-with-email.dto';
import { LoginWithEmailDto } from '../../application/dto/login-with-email.dto';
import { AuthTokenService } from '../../application/services/auth-token.service';
import { User } from '../../domain/entities/user.entity';
import type { Response } from 'express';
import { JwtAuthGuard } from '../../infrastructure/guards/jwt-auth.guard';
import { CurrentUser } from 'src/shared/infrastructure/decorators/current-user.decorator';
import { Public } from 'src/shared/decorators/public.decorator';
import { TenantOptional } from 'src/shared/decorators/tenant-optional.decorator';

/**
 * Projede henüz global ValidationPipe yok (bkz. issue #3). O gelene kadar bu
 * endpoint'lerin DTO kurallarını burada çalıştırıyoruz. whitelist: DTO'da olmayan
 * alanları atar; forbidNonWhitelisted: öyle bir alan gelirse 400 döner.
 */
const validate = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
});

interface AuthResponse {
  accessToken: string;
  user: { id: string; email: string; displayName: string };
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly authTokenService: AuthTokenService,
  ) {}

  @Get('google')
  @Public()
  @UseGuards(GoogleAuthGuard)
  async googleAuth() {}

  @Get('google/callback')
  @Public()
  @UseGuards(GoogleAuthGuard)
  async googleAuthCallback(@Req() req, @Res() res: Response) {
    const { googleId, email, displayName, avatarUrl } = req.user;

    const user: User = await this.commandBus.execute(
      new RegisterUserCommand(googleId, email, displayName, avatarUrl),
    );

    const token = this.authTokenService.issueFor(user);

    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
  }

  /** E-posta ve şifre ile yeni hesap açar ve doğrudan giriş yapılmış sayar. */
  @Post('register')
  @Public()
  @TenantOptional()
  async register(
    @Body(validate) dto: RegisterWithEmailDto,
  ): Promise<AuthResponse> {
    const user: User = await this.commandBus.execute(
      new RegisterWithEmailCommand(dto.email, dto.displayName, dto.password),
    );
    return this.toAuthResponse(user);
  }

  /** E-posta ve şifre ile giriş. Başarısızlıkta her durumda aynı 401 mesajı döner. */
  @Post('login')
  @Public()
  @TenantOptional()
  @HttpCode(HttpStatus.OK)
  async login(@Body(validate) dto: LoginWithEmailDto): Promise<AuthResponse> {
    const user: User = await this.commandBus.execute(
      new LoginWithEmailCommand(dto.email, dto.password),
    );
    return this.toAuthResponse(user);
  }

  @Get('profile')
  @TenantOptional()
  @UseGuards(JwtAuthGuard)
  async getProfile(@CurrentUser() user) {
    return user;
  }

  private toAuthResponse(user: User): AuthResponse {
    return {
      accessToken: this.authTokenService.issueFor(user),
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName.value,
      },
    };
  }
}
