import { NotFoundException } from '@nestjs/common';
import { UnbanUserHandler } from './commands/unban-user/unban-user.handler';
import { UnbanUserCommand } from './commands/unban-user/unban-user.command';
import {
  GetActiveBansHandler,
  MAX_PAGE_SIZE,
} from './queries/get-active-bans/get-active-bans.handler';
import { GetActiveBansQuery } from './queries/get-active-bans/get-active-bans.query';
import { UserBan } from '../domain/entities/user-ban.entity';
import { ModerationAction } from '../domain/enums/moderation-action.enum';
import type { IUserBanRepository } from '../domain/repositories/user-ban.repository.interface';

function mockRepository(): jest.Mocked<IUserBanRepository> {
  return {
    save: jest.fn().mockResolvedValue(undefined),
    findById: jest.fn(),
    findActiveByUserId: jest.fn(),
    findAllActiveByUserId: jest.fn().mockResolvedValue([]),
    findActive: jest.fn().mockResolvedValue([]),
    countActive: jest.fn().mockResolvedValue(0),
    findByUserId: jest.fn(),
    findAll: jest.fn(),
    delete: jest.fn(),
    countByUserId: jest.fn(),
  };
}

const permanentBan = () =>
  UserBan.create({
    userId: 'user-1',
    action: ModerationAction.BAN_USER_PERMANENT,
    reason: 'spam',
    moderatorId: 'mod-1',
  });

describe('UnbanUserHandler', () => {
  it('kullanıcının yürürlükteki tüm banlarını kaldırır ve kaydeder', async () => {
    const repo = mockRepository();
    const bans = [permanentBan(), permanentBan()];
    repo.findAllActiveByUserId.mockResolvedValue(bans);
    const handler = new UnbanUserHandler(repo);

    const ids = await handler.execute(
      new UnbanUserCommand('user-1', 'mod-2', 'itiraz kabul edildi'),
    );

    expect(ids).toEqual(bans.map((b) => b.id));
    expect(repo.save).toHaveBeenCalledTimes(2);
    expect(bans.every((b) => b.isLifted && b.liftedBy === 'mod-2')).toBe(true);
  });

  it('yürürlükte ban yoksa 404 döner ve hiçbir şey kaydetmez', async () => {
    const repo = mockRepository();
    const handler = new UnbanUserHandler(repo);

    await expect(
      handler.execute(new UnbanUserCommand('user-1', 'mod-2', 'neden')),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(repo.save).not.toHaveBeenCalled();
  });
});

describe('GetActiveBansHandler', () => {
  it('yürürlükteki banları ve toplam sayıyı döndürür', async () => {
    const repo = mockRepository();
    const b = permanentBan();
    repo.findActive.mockResolvedValue([b]);
    repo.countActive.mockResolvedValue(7);
    const handler = new GetActiveBansHandler(repo);

    const result = await handler.execute(new GetActiveBansQuery(20, 0));

    expect(result.total).toBe(7);
    expect(result.items).toEqual([
      expect.objectContaining({
        id: b.id,
        userId: 'user-1',
        action: 'BAN_USER_PERMANENT',
      }),
    ]);
  });

  it(`sayfa boyutunu ${MAX_PAGE_SIZE} ile sınırlar, negatif değerleri düzeltir`, async () => {
    const repo = mockRepository();
    const handler = new GetActiveBansHandler(repo);

    await handler.execute(new GetActiveBansQuery(10000, -5));

    expect(repo.findActive).toHaveBeenCalledWith(MAX_PAGE_SIZE, 0);
  });
});
