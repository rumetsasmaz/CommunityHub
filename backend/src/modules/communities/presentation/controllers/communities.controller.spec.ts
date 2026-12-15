import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CommunitiesController } from './communities.controller';

const community = (id: string) => ({
  id,
  name: { toString: () => `Topluluk ${id}` },
  description: { toString: () => '' },
  visibility: 'PUBLIC',
  founderId: 'kurucu',
  tenantId: `tenant-${id}`,
  createdAt: new Date(),
  updatedAt: new Date(),
});

function setup(memberships: Array<{ communityId: string; status: string }>) {
  const queryBus = {
    execute: jest
      .fn()
      .mockResolvedValue([community('a'), community('b'), community('c')]),
  } as unknown as QueryBus;
  const findByUserId = jest.fn().mockResolvedValue(memberships);
  const controller = new CommunitiesController({} as CommandBus, queryBus, {
    findByUserId,
  } as never);
  return { controller, findByUserId };
}

describe('CommunitiesController.getCommunities — isMember', () => {
  it('giriş yapmış kullanıcı için sadece AKTİF üyeliklerde isMember=true', async () => {
    const { controller } = setup([
      { communityId: 'a', status: 'ACTIVE' },
      { communityId: 'b', status: 'PENDING' },
    ]);

    const result = await controller.getCommunities('mehmet');

    expect(result.map((c) => [c.id, c.isMember])).toEqual([
      ['a', true],
      ['b', false],
      ['c', false],
    ]);
  });

  it('anonim istekte isMember alanı hiç yok ve üyelik sorgulanmaz', async () => {
    const { controller, findByUserId } = setup([]);

    const result = await controller.getCommunities(undefined);

    expect(result.every((c) => !('isMember' in c))).toBe(true);
    expect(findByUserId).not.toHaveBeenCalled();
  });
});
