import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ClubsController } from './clubs.controller';
import { Club } from '../../domain/entities/club.entity';

const club = () =>
  Club.create({
    name: 'Web Geliştirme Kulübü',
    description: 'Next.js ve NestJS ile web uygulamaları geliştiriyoruz.',
    leaderId: 'kurucu-id',
  });

function controllerReturning(result: unknown) {
  const queryBus = {
    execute: jest.fn().mockResolvedValue(result),
  } as unknown as QueryBus;
  return new ClubsController({} as CommandBus, queryBus);
}

// Query handler'lar domain nesnesi (Club) döndürür. Controller onu bir kez daha
// ClubMapper.toDomain'den geçirince "name.trim is not a function" ile 500 dönüyordu.
describe('ClubsController — domain nesnesini DTO’ya çevirme', () => {
  it('GET /clubs: liste hatasız DTO’ya çevrilir', async () => {
    const result = await controllerReturning([club()]).getAllClubs();

    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      name: 'Web Geliştirme Kulübü',
      description: 'Next.js ve NestJS ile web uygulamaları geliştiriyoruz.',
      leaders: ['kurucu-id'],
    });
  });

  it('GET /clubs/:id: tek kulüp hatasız DTO’ya çevrilir', async () => {
    const c = club();

    const result = await controllerReturning(c).getClub(c.id);

    expect(result).toMatchObject({ id: c.id, name: 'Web Geliştirme Kulübü' });
  });
});
