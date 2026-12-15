import { UserMapper } from './user.mapper';
import { User } from '../../../../domain/entities/user.entity';
import { RoleType } from '../../../../domain/enums/role-type.enum';
import { UserStatus } from '../../../../domain/enums/user-status.enum';

/**
 * passwordHash için üç durum var ve mapper bunları ayırt etmek zorunda:
 * string → yaz, null → sütunu NULL yap, undefined → hiç dokunma.
 */
describe('UserMapper.toPersistence — passwordHash', () => {
  const restore = (passwordHash?: string | null) =>
    User.restore(
      'id-1',
      null,
      'ayse@ornek.com',
      'Ayşe',
      [RoleType.GUEST],
      UserStatus.ACTIVE,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      passwordHash,
    );

  it('hash varsa yazar', () => {
    expect(UserMapper.toPersistence(restore('hash')).passwordHash).toBe('hash');
  });

  it("hash okunmadan yüklenmiş kullanıcıda alanı hiç set etmez (var olan hash'i silmez)", () => {
    // TypeORM save() undefined değerli alanları UPDATE'e katmaz (gerçek veritabanında da denendi).
    expect(
      UserMapper.toPersistence(restore(undefined)).passwordHash,
    ).toBeUndefined();
  });

  it('şifre iptal edildiyse (null) sütunu NULL yapar', () => {
    const user = User.createWithEmail('ayse@ornek.com', 'Ayşe', 'hash');
    user.linkGoogleAccount('google-123');

    expect(UserMapper.toPersistence(user).passwordHash).toBeNull();
  });
});
