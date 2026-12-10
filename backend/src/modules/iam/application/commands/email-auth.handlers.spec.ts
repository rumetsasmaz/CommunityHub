import {
  ConflictException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { RegisterWithEmailHandler } from './register-with-email/register-with-email.handler';
import { RegisterWithEmailCommand } from './register-with-email/register-with-email.command';
import {
  LoginWithEmailHandler,
  INVALID_CREDENTIALS_MESSAGE,
} from './login-with-email/login-with-email.handler';
import { LoginWithEmailCommand } from './login-with-email/login-with-email.command';
import { RegisterUserHandler } from './register-user/register-user.handler';
import { RegisterUserCommand } from './register-user/register-user.command';
import { EventBus } from '@nestjs/cqrs';
import { User } from '../../domain/entities/user.entity';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface';

/**
 * Handler'ları veritabanı olmadan test ediyoruz: repository yerine jest.fn() ile
 * sahte (mock) bir nesne veriyoruz. Böylece sadece handler'ın kendi mantığını sınıyoruz.
 */
function mockRepository(): jest.Mocked<IUserRepository> {
  return {
    save: jest.fn((u: User) => Promise.resolve(u)),
    update: jest.fn((u: User) => Promise.resolve(u)),
    findById: jest.fn(),
    findByGoogleId: jest.fn().mockResolvedValue(null),
    findByEmail: jest.fn().mockResolvedValue(null),
    findByEmailWithPassword: jest.fn().mockResolvedValue(null),
    findAll: jest.fn(),
    findByRole: jest.fn(),
    delete: jest.fn(),
    exists: jest.fn(),
  };
}
// Handler EventBus'tan sadece publish'i kullanıyor; gerisini taklit etmeye gerek yok.
const mockEventBus = () => ({ publish: jest.fn() }) as unknown as EventBus;

// Testler hızlı olsun diye düşük maliyetli hash (gerçek kodda 12).
const hashOf = (password: string) => bcrypt.hash(password, 4);

describe('RegisterWithEmailHandler', () => {
  it("şifreyi hash'leyip kaydeder, düz şifre hiçbir yerde tutulmaz", async () => {
    const repo = mockRepository();
    const handler = new RegisterWithEmailHandler(repo, mockEventBus());

    const user = await handler.execute(
      new RegisterWithEmailCommand('Ayse@Ornek.com', 'Ayşe', 'gizli-sifre-123'),
    );

    expect(repo.save).toHaveBeenCalledTimes(1);
    expect(user.email).toBe('ayse@ornek.com');
    expect(user.passwordHash).not.toBe('gizli-sifre-123');
    expect(await bcrypt.compare('gizli-sifre-123', user.passwordHash!)).toBe(
      true,
    );
  });

  it('e-posta zaten kayıtlıysa 409 döner ve kaydetmez', async () => {
    const repo = mockRepository();
    repo.findByEmail.mockResolvedValue(
      User.create('google-1', 'ayse@ornek.com', 'Ayşe'),
    );
    const handler = new RegisterWithEmailHandler(repo, mockEventBus());

    await expect(
      handler.execute(
        new RegisterWithEmailCommand(
          'ayse@ornek.com',
          'Ayşe',
          'gizli-sifre-123',
        ),
      ),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(repo.save).not.toHaveBeenCalled();
  });
});

describe('LoginWithEmailHandler', () => {
  it('doğru şifreyle kullanıcıyı döndürür', async () => {
    const repo = mockRepository();
    const stored = User.createWithEmail(
      'ayse@ornek.com',
      'Ayşe',
      await hashOf('gizli-sifre-123'),
    );
    repo.findByEmailWithPassword.mockResolvedValue(stored);
    const handler = new LoginWithEmailHandler(repo);

    const user = await handler.execute(
      new LoginWithEmailCommand('AYSE@ornek.com', 'gizli-sifre-123'),
    );

    expect(user.id).toBe(stored.id);
    expect(repo.findByEmailWithPassword).toHaveBeenCalledWith('ayse@ornek.com');
  });

  it('yanlış şifrede 401 ve genel mesaj döner', async () => {
    const repo = mockRepository();
    repo.findByEmailWithPassword.mockResolvedValue(
      User.createWithEmail(
        'ayse@ornek.com',
        'Ayşe',
        await hashOf('gizli-sifre-123'),
      ),
    );
    const handler = new LoginWithEmailHandler(repo);

    await expect(
      handler.execute(new LoginWithEmailCommand('ayse@ornek.com', 'yanlis')),
    ).rejects.toThrow(new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE));
  });

  it('kullanıcı yoksa da aynı 401 mesajı döner (hangi e-postanın kayıtlı olduğu sızmaz)', async () => {
    const handler = new LoginWithEmailHandler(mockRepository());

    await expect(
      handler.execute(new LoginWithEmailCommand('yok@ornek.com', 'bir-sifre')),
    ).rejects.toThrow(new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE));
  }, 15000);

  it('şifresi olmayan (Google) kullanıcı e-postayla giremez', async () => {
    const repo = mockRepository();
    repo.findByEmailWithPassword.mockResolvedValue(
      User.create('google-1', 'ayse@ornek.com', 'Ayşe'),
    );
    const handler = new LoginWithEmailHandler(repo);

    await expect(
      handler.execute(new LoginWithEmailCommand('ayse@ornek.com', 'bir-sifre')),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  }, 15000);

  it('askıya alınmış kullanıcı doğru şifreyle de giremez (403)', async () => {
    const repo = mockRepository();
    const stored = User.createWithEmail(
      'ayse@ornek.com',
      'Ayşe',
      await hashOf('gizli-sifre-123'),
    );
    stored.suspend('test');
    repo.findByEmailWithPassword.mockResolvedValue(stored);
    const handler = new LoginWithEmailHandler(repo);

    await expect(
      handler.execute(
        new LoginWithEmailCommand('ayse@ornek.com', 'gizli-sifre-123'),
      ),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });
});

describe('RegisterUserHandler (Google) — hesap bağlama', () => {
  it('aynı e-postayla e-posta hesabı varsa yeni kullanıcı açmaz, Google hesabını bağlar', async () => {
    const repo = mockRepository();
    const emailUser = User.createWithEmail('ayse@ornek.com', 'Ayşe', 'hash');
    repo.findByEmail.mockResolvedValue(emailUser);
    const handler = new RegisterUserHandler(repo, mockEventBus());

    const user = await handler.execute(
      new RegisterUserCommand('google-123', 'Ayse@Ornek.com', 'Ayşe'),
    );

    expect(repo.save).not.toHaveBeenCalled();
    expect(repo.update).toHaveBeenCalledTimes(1);
    expect(user.id).toBe(emailUser.id);
    expect(user.googleId?.value).toBe('google-123');
    // Kimin koyduğunu bilmediğimiz şifre iptal edildi; kaydedilen nesnede null.
    expect(user.passwordHash).toBeNull();
    expect(repo.update.mock.calls[0][0].passwordHash).toBeNull();
  });

  it('hiç kayıt yoksa yeni Google kullanıcısı oluşturur', async () => {
    const repo = mockRepository();
    const handler = new RegisterUserHandler(repo, mockEventBus());

    await handler.execute(
      new RegisterUserCommand('google-123', 'yeni@ornek.com', 'Yeni'),
    );

    expect(repo.save).toHaveBeenCalledTimes(1);
  });
});
