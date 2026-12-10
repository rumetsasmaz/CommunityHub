import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  ForbiddenException,
  Inject,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { LoginWithEmailCommand } from './login-with-email.command';
import { User } from '../../../domain/entities/user.entity';
import type { IUserRepository } from '../../../domain/repositories/user.repository.interface';
import { BCRYPT_ROUNDS } from '../register-with-email/register-with-email.handler';

export const INVALID_CREDENTIALS_MESSAGE = 'E-posta veya şifre hatalı';

/**
 * Kullanıcı bulunamadığında da bir bcrypt karşılaştırması yapmak için sahte bir hash.
 * Böylece "e-posta yok" ve "şifre yanlış" cevapları aynı sürede döner ve saldırgan
 * cevap süresine bakarak hangi e-postaların kayıtlı olduğunu çıkaramaz (timing attack).
 */
let dummyHash: Promise<string> | undefined;
const getDummyHash = () =>
  (dummyHash ??= bcrypt.hash('kullanici-yok', BCRYPT_ROUNDS));

@CommandHandler(LoginWithEmailCommand)
export class LoginWithEmailHandler
  implements ICommandHandler<LoginWithEmailCommand>
{
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(command: LoginWithEmailCommand): Promise<User> {
    const email = command.email.toLowerCase().trim();
    const user = await this.userRepository.findByEmailWithPassword(email);

    // Google kullanıcısının şifresi yoktur; onu da "yanlış şifre" gibi ele alıyoruz.
    const hash = user?.passwordHash ?? (await getDummyHash());
    const passwordMatches = await bcrypt.compare(command.password, hash);

    if (!user || !user.hasPassword() || !passwordMatches) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    if (!user.isActive()) {
      throw new ForbiddenException('Hesabınız askıya alınmış');
    }

    return user;
  }
}
