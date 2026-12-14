import { UserBan } from './user-ban.entity';
import { ModerationAction } from '../enums/moderation-action.enum';

const NOW = new Date('2026-12-10T12:00:00Z');
const YESTERDAY = new Date('2026-12-09T12:00:00Z');
const TOMORROW = new Date('2026-12-11T12:00:00Z');

const ban = (action: ModerationAction, banUntil?: Date) =>
  UserBan.create({
    userId: 'user-1',
    action,
    reason: 'kural ihlali',
    moderatorId: 'mod-1',
    banUntil,
  });

describe('UserBan', () => {
  describe('isActiveAt', () => {
    it('süresiz ban yürürlüktedir', () => {
      expect(ban(ModerationAction.BAN_USER_PERMANENT).isActiveAt(NOW)).toBe(
        true,
      );
    });

    it('süresi dolmamış geçici ban yürürlüktedir', () => {
      expect(
        ban(ModerationAction.BAN_USER_TEMPORARY, TOMORROW).isActiveAt(NOW),
      ).toBe(true);
    });

    it('süresi dolmuş geçici ban yürürlükte değildir', () => {
      expect(
        ban(ModerationAction.BAN_USER_TEMPORARY, YESTERDAY).isActiveAt(NOW),
      ).toBe(false);
    });

    it('askıya alma (SUSPEND_USER) da bir bandır', () => {
      expect(ban(ModerationAction.SUSPEND_USER).isActiveAt(NOW)).toBe(true);
    });

    it('uyarı (WARN) bir ban değildir; süresi olmasa da yürürlükte sayılmaz', () => {
      const warn = ban(ModerationAction.WARN);
      expect(warn.isBan).toBe(false);
      expect(warn.isActiveAt(NOW)).toBe(false);
    });
  });

  describe('lift', () => {
    it('yürürlükteki banı kaldırır ve kim, ne zaman, neden bilgisini tutar', () => {
      const b = ban(ModerationAction.BAN_USER_PERMANENT);

      b.lift('mod-2', '  itiraz kabul edildi  ', NOW);

      expect(b.isLifted).toBe(true);
      expect(b.isActiveAt(NOW)).toBe(false);
      expect(b.liftedAt).toEqual(NOW);
      expect(b.liftedBy).toBe('mod-2');
      expect(b.liftReason).toBe('itiraz kabul edildi');
      // Asıl ban bilgisi kaybolmaz (denetim izi)
      expect(b.reason).toBe('kural ihlali');
      expect(b.moderatorId).toBe('mod-1');
    });

    it('zaten kaldırılmış banı tekrar kaldırmaz', () => {
      const b = ban(ModerationAction.BAN_USER_PERMANENT);
      b.lift('mod-2', 'ilk kaldırma', NOW);

      expect(() => b.lift('mod-2', 'ikinci kez', NOW)).toThrow();
    });

    it('süresi dolmuş banı kaldırmaz', () => {
      expect(() =>
        ban(ModerationAction.BAN_USER_TEMPORARY, YESTERDAY).lift(
          'mod-2',
          'gerek yok',
          NOW,
        ),
      ).toThrow();
    });

    it('ban olmayan bir kaydı (WARN) kaldırmaz', () => {
      expect(() =>
        ban(ModerationAction.WARN).lift('mod-2', 'neden', NOW),
      ).toThrow();
    });

    it('gerekçe olmadan kaldırmaz', () => {
      expect(() =>
        ban(ModerationAction.BAN_USER_PERMANENT).lift('mod-2', '   ', NOW),
      ).toThrow();
    });
  });
});
