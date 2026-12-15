import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, NotFoundException } from '@nestjs/common';
import { UnbanUserCommand } from './unban-user.command';
import type { IUserBanRepository } from '../../../domain/repositories/user-ban.repository.interface';

/**
 * Kullanıcının yürürlükteki tüm banlarını kaldırır. Ban kayıtları silinmez;
 * kim, ne zaman, neden kaldırdığı kayda geçer (denetim izi).
 */
@CommandHandler(UnbanUserCommand)
export class UnbanUserHandler implements ICommandHandler<UnbanUserCommand> {
  constructor(
    @Inject('IUserBanRepository')
    private readonly repository: IUserBanRepository,
  ) {}

  async execute(command: UnbanUserCommand): Promise<string[]> {
    const activeBans = await this.repository.findAllActiveByUserId(
      command.userId,
    );
    if (activeBans.length === 0) {
      throw new NotFoundException('Bu kullanıcının yürürlükte bir banı yok');
    }

    for (const ban of activeBans) {
      ban.lift(command.moderatorId, command.reason);
      await this.repository.save(ban);
    }

    return activeBans.map((ban) => ban.id);
  }
}
