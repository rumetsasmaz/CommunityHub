import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { BanUserDto } from './ban-user.dto';

async function errorsFor(body: Record<string, unknown>): Promise<string[]> {
  const errors = await validate(plainToInstance(BanUserDto, body));
  return errors.map((e) => e.property);
}

describe('BanUserDto', () => {
  it('süreli ban: tarih ve sebeple geçerli', async () => {
    expect(
      await errorsFor({
        action: 'BAN_USER_TEMPORARY',
        reason: 'Spam',
        banUntil: '2030-01-01T00:00:00.000Z',
      }),
    ).toEqual([]);
  });

  it('kalıcı ban: tarih gerekmez', async () => {
    expect(
      await errorsFor({ action: 'BAN_USER_PERMANENT', reason: 'Taciz' }),
    ).toEqual([]);
  });

  it('süreli ban ve askıya almada tarih zorunlu', async () => {
    expect(
      await errorsFor({ action: 'BAN_USER_TEMPORARY', reason: 'Spam' }),
    ).toEqual(['banUntil']);
    expect(await errorsFor({ action: 'SUSPEND_USER', reason: 'Spam' })).toEqual(
      ['banUntil'],
    );
  });

  it('ban olmayan işlemleri (WARN, DELETE_CONTENT) reddeder', async () => {
    for (const action of ['WARN', 'DELETE_CONTENT', 'RESTORE_CONTENT']) {
      expect(
        await errorsFor({ action, reason: 'Deneme', banUntil: '2030-01-01' }),
      ).toContain('action');
    }
  });

  it('çok kısa sebebi reddeder', async () => {
    expect(
      await errorsFor({ action: 'BAN_USER_PERMANENT', reason: 'x' }),
    ).toEqual(['reason']);
  });
});
