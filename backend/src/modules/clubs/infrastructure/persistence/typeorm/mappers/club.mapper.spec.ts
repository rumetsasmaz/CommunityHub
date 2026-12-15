import { ClubMapper } from './club.mapper';
import { Club } from '../../../../domain/entities/club.entity';
import { ClubOrmEntity } from '../entities/club.orm-entity';

describe('ClubMapper', () => {
  const create = () =>
    Club.create({
      name: 'Web Geliştirme Kulübü',
      description: 'Next.js ve NestJS ile web uygulamaları geliştiriyoruz.',
      leaderId: 'kurucu-id',
    });

  it('kurucuyu createdByUserId sütununa yazar (veritabanında NOT NULL)', () => {
    const orm = ClubMapper.toPersistence(create());

    expect(orm.createdByUserId).toBe('kurucu-id');
  });

  it('veritabanından okurken kurucuyu geri yükler', () => {
    const orm = ClubMapper.toPersistence(create()) as ClubOrmEntity;

    const restored = ClubMapper.toDomain(orm);

    expect(restored.createdBy).toBe('kurucu-id');
  });

  it('liderlik başkasına geçse de kurucu değişmez', () => {
    const club = create();
    club.addLeader('yeni-lider');

    expect(club.createdBy).toBe('kurucu-id');
    expect(club.leaders).toContain('yeni-lider');
  });
});
