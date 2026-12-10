import { User } from './user.entity';
import { RoleType } from '../enums/role-type.enum';
import { UserStatus } from '../enums/user-status.enum';
import { UserRegisteredEvent } from '../events/user-registered.event';

describe('User', () => {
  describe('createWithEmail', () => {
    it("Google kimliği olmadan, şifre hash'iyle kullanıcı oluşturur", () => {
      const user = User.createWithEmail('Ayse@Ornek.com ', 'Ayşe', 'hash');

      expect(user.googleId).toBeUndefined();
      expect(user.passwordHash).toBe('hash');
      expect(user.hasPassword()).toBe(true);
      expect(user.email).toBe('ayse@ornek.com');
      expect(user.roles).toEqual([RoleType.GUEST]);
      expect(user.isActive()).toBe(true);
    });

    it('kayıt olayını googleId olmadan yayınlar', () => {
      const user = User.createWithEmail('ayse@ornek.com', 'Ayşe', 'hash');

      expect(user.events).toHaveLength(1);
      expect((user.events[0] as UserRegisteredEvent).googleId).toBeNull();
    });

    it('hash olmadan kullanıcı oluşturmaz', () => {
      expect(() =>
        User.createWithEmail('ayse@ornek.com', 'Ayşe', ''),
      ).toThrow();
    });
  });

  describe('create (Google)', () => {
    it('şifresiz kullanıcı oluşturur', () => {
      const user = User.create('google-123', 'ayse@ornek.com', 'Ayşe');

      expect(user.googleId?.value).toBe('google-123');
      expect(user.hasPassword()).toBe(false);
    });
  });

  describe('restore', () => {
    it('googleId null olan bir kaydı geri yükleyebilir', () => {
      const user = User.restore(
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
        'hash',
      );

      expect(user.googleId).toBeUndefined();
      expect(user.passwordHash).toBe('hash');
    });
  });

  describe('linkGoogleAccount', () => {
    it('Google hesabı olmayan kullanıcıya Google kimliği bağlar', () => {
      const user = User.createWithEmail('ayse@ornek.com', 'Ayşe', 'hash');

      user.linkGoogleAccount('google-123');

      expect(user.googleId?.value).toBe('google-123');
    });

    it('bağlarken doğrulanmamış şifreyi iptal eder (pre-account takeover)', () => {
      // Saldırgan Ayşe'nin e-postasıyla şifreli hesap açmış olabilir;
      // Ayşe Google ile girdiğinde saldırganın şifresi artık çalışmamalı.
      const user = User.createWithEmail(
        'ayse@ornek.com',
        'Ayşe',
        'saldirganin-hashi',
      );

      user.linkGoogleAccount('google-123');

      expect(user.passwordHash).toBeNull();
      expect(user.hasPassword()).toBe(false);
    });

    it('aynı Google kimliği tekrar bağlanırsa bir şey yapmaz', () => {
      const user = User.create('google-123', 'ayse@ornek.com', 'Ayşe');

      expect(() => user.linkGoogleAccount('google-123')).not.toThrow();
    });

    it('farklı bir Google hesabına bağlı kullanıcıyı yeniden bağlamaz', () => {
      const user = User.create('google-123', 'ayse@ornek.com', 'Ayşe');

      expect(() => user.linkGoogleAccount('google-999')).toThrow();
    });
  });
});
