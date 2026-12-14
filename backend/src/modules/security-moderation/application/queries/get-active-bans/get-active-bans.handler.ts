import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetActiveBansQuery } from './get-active-bans.query';
import type { IUserBanRepository } from '../../../domain/repositories/user-ban.repository.interface';

export interface ActiveBanDto {
  id: string;
  userId: string;
  action: string;
  reason: string;
  moderatorId: string;
  banUntil?: Date;
  createdAt: Date;
}

/** En fazla bu kadar kayıt tek seferde döner. */
export const MAX_PAGE_SIZE = 100;

@QueryHandler(GetActiveBansQuery)
export class GetActiveBansHandler implements IQueryHandler<GetActiveBansQuery> {
  constructor(
    @Inject('IUserBanRepository')
    private readonly repository: IUserBanRepository,
  ) {}

  async execute(
    query: GetActiveBansQuery,
  ): Promise<{ items: ActiveBanDto[]; total: number }> {
    const limit = Math.min(Math.max(query.limit, 1), MAX_PAGE_SIZE);
    const offset = Math.max(query.offset, 0);

    const [bans, total] = await Promise.all([
      this.repository.findActive(limit, offset),
      this.repository.countActive(),
    ]);

    return {
      items: bans.map((ban) => ({
        id: ban.id,
        userId: ban.userId,
        action: ban.action,
        reason: ban.reason,
        moderatorId: ban.moderatorId,
        banUntil: ban.banUntil,
        createdAt: ban.createdAt,
      })),
      total,
    };
  }
}
