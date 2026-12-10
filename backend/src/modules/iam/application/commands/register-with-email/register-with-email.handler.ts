import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { ConflictException, Inject } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { RegisterWithEmailCommand } from './register-with-email.command';
import { User } from '../../../domain/entities/user.entity';
import type { IUserRepository } from '../../../domain/repositories/user.repository.interface';

/** bcrypt'in "maliyet" (cost) değeri: her +1 hesaplamayı iki kat yavaşlatır. 12 güncel makul değer. */
export const BCRYPT_ROUNDS = 12;

@CommandHandler(RegisterWithEmailCommand)
export class RegisterWithEmailHandler
  implements ICommandHandler<RegisterWithEmailCommand>
{
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RegisterWithEmailCommand): Promise<User> {
    const email = command.email.toLowerCase().trim();

    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      // Google ile kayıtlı biri de olabilir; o durumda "Google ile giriş yap" demek doğru yönlendirme.
      throw new ConflictException(
        'Bu e-posta adresiyle kayıtlı bir hesap zaten var',
      );
    }

    const passwordHash = await bcrypt.hash(command.password, BCRYPT_ROUNDS);
    const user = User.createWithEmail(email, command.displayName, passwordHash);

    const saved = await this.userRepository.save(user);

    user.events.forEach((event) => this.eventBus.publish(event));
    user.clearEvents();

    return saved;
  }
}
