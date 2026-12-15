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
    execute: jest.fn().mockResolvedValue({
      data: [community('a'), community('b'), community('c')],
      total: 23,
    }),
  } as unknown as QueryBus;
  const findByUserId = jest.fn().mockResolvedValue(memberships);
  const controller = new CommunitiesController({} as CommandBus, queryBus, {
    findByUserId,
  } as never);
  return { controller, findByUserId };
}

const page1 = { page: 1, limit: 20 };

describe('CommunitiesController.getCommunities — isMember', () => {
  it('giriş yapmış kullanıcı için sadece AKTİF üyeliklerde isMember=true', async () => {
    const { controller } = setup([
      { communityId: 'a', status: 'ACTIVE' },
      { communityId: 'b', status: 'PENDING' },
    ]);

    const result = await controller.getCommunities(page1, 'mehmet');

    expect(result.data.map((c) => [c.id, c.isMember])).toEqual([
      ['a', true],
      ['b', false],
      ['c', false],
    ]);
  });

  it('anonim istekte isMember alanı hiç yok ve üyelik sorgulanmaz', async () => {
    const { controller, findByUserId } = setup([]);

    const result = await controller.getCommunities(page1, undefined);

    expect(result.data.every((c) => !('isMember' in c))).toBe(true);
    expect(findByUserId).not.toHaveBeenCalled();
  });
});

describe('CommunitiesController.getCommunities — sayfalama', () => {
  it('istenen sayfayı sorguya iletir ve meta bilgisini döndürür', async () => {
    const { controller } = setup([]);
    const execute = (
      controller as unknown as { queryBus: { execute: jest.Mock } }
    ).queryBus.execute;

    const result = await controller.getCommunities({ page: 2, limit: 10 });

    expect(execute.mock.calls[0][0]).toMatchObject({ page: 2, limit: 10 });
    expect(result.meta).toMatchObject({
      page: 2,
      limit: 10,
      total: 23,
      totalPages: 3,
      hasNext: true,
    });
  });
});
