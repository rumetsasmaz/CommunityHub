import { NotFoundException } from '@nestjs/common';
import { GetPublicProfileHandler } from './get-public-profile.handler';
import { GetPublicProfileQuery } from './get-public-profile.query';
import { User } from '../../../domain/entities/user.entity';
import type { IUserRepository } from '../../../domain/repositories/user.repository.interface';

function mockRepository(user: User | null): jest.Mocked<IUserRepository> {
  return {
    save: jest.fn(),
    update: jest.fn(),
    findById: jest.fn().mockResolvedValue(user),
    findByGoogleId: jest.fn(),
    findByEmail: jest.fn(),
    findByEmailWithPassword: jest.fn(),
    findAll: jest.fn(),
    findByRole: jest.fn(),
    delete: jest.fn(),
    exists: jest.fn(),
  };
}

const ayse = () => {
  const user = User.createWithEmail('ayse@ornek.com', 'Ayşe Yılmaz', 'hash');
  user.updateProfile(undefined, 'https://example.com/a.png', 'Merhaba');
  return user;
};

describe('GetPublicProfileHandler', () => {
  it('sadece herkese açık alanları döndürür', async () => {
    const user = ayse();
    const handler = new GetPublicProfileHandler(mockRepository(user));

    const profile = await handler.execute(new GetPublicProfileQuery(user.id));

    expect(profile).toEqual({
      id: user.id,
      displayName: 'Ayşe Yılmaz',
      avatarUrl: 'https://example.com/a.png',
      bio: 'Merhaba',
      createdAt: user.createdAt,
    });
  });

  it('e-posta, rol, durum ve tenant bilgisini sızdırmaz', async () => {
    const user = ayse();
    const handler = new GetPublicProfileHandler(mockRepository(user));

    const profile = await handler.execute(new GetPublicProfileQuery(user.id));

    for (const privateField of [
      'email',
      'roles',
      'status',
      'primaryTenantId',
      'passwordHash',
      'googleId',
    ]) {
      expect(profile).not.toHaveProperty(privateField);
    }
  });

  it('kullanıcı yoksa 404', async () => {
    const handler = new GetPublicProfileHandler(mockRepository(null));

    await expect(
      handler.execute(new GetPublicProfileQuery('yok')),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('askıya alınmış kullanıcıyı da aynı 404 ile gizler', async () => {
    const user = ayse();
    user.suspend('kural ihlali');
    const handler = new GetPublicProfileHandler(mockRepository(user));

    await expect(
      handler.execute(new GetPublicProfileQuery(user.id)),
    ).rejects.toThrow(new NotFoundException('User not found'));
  });
});
