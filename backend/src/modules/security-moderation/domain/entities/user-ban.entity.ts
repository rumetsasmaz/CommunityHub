import { BaseEntity } from '../../../../shared/domain/base-entity';
import { ModerationAction } from '../enums/moderation-action.enum';

interface UserBanProps {
  userId: string;
  action: ModerationAction;
  reason: string;
  moderatorId: string;
  banUntil?: Date;
  // Ban kaldırıldıysa: ne zaman, kim, neden. Kayıt silinmez; geçmiş korunur.
  liftedAt?: Date;
  liftedBy?: string;
  liftReason?: string;
}

/** Kullanıcının erişimini kısıtlayan işlemler. WARN, HIDE_CONTENT gibi işlemler "ban" sayılmaz. */
export const BAN_ACTIONS: readonly ModerationAction[] = [
  ModerationAction.SUSPEND_USER,
  ModerationAction.BAN_USER_TEMPORARY,
  ModerationAction.BAN_USER_PERMANENT,
];

export class UserBan extends BaseEntity {
  private props: UserBanProps;

  private constructor(
    id: string,
    props: UserBanProps,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt || new Date(), updatedAt);
    this.props = props;
  }

  get userId(): string {
    return this.props.userId;
  }

  get action(): ModerationAction {
    return this.props.action;
  }

  get reason(): string {
    return this.props.reason;
  }

  get moderatorId(): string {
    return this.props.moderatorId;
  }

  get banUntil(): Date | undefined {
    return this.props.banUntil;
  }

  get liftedAt(): Date | undefined {
    return this.props.liftedAt;
  }

  get liftedBy(): string | undefined {
    return this.props.liftedBy;
  }

  get liftReason(): string | undefined {
    return this.props.liftReason;
  }

  /** Bu kayıt gerçekten bir ban mı (uyarı ya da içerik işlemi değil)? */
  get isBan(): boolean {
    return BAN_ACTIONS.includes(this.props.action);
  }

  get isLifted(): boolean {
    return !!this.props.liftedAt;
  }

  /** Şu an yürürlükte mi: gerçek bir ban, kaldırılmamış ve süresi dolmamış. */
  get isActive(): boolean {
    return this.isActiveAt(new Date());
  }

  /** Belirli bir andaki durum. Testlerde saati sabitlemek için ayrı bir metot. */
  public isActiveAt(now: Date): boolean {
    if (!this.isBan || this.isLifted) {
      return false;
    }
    if (!this.props.banUntil) {
      return true; // süresiz ban
    }
    return this.props.banUntil > now;
  }

  /**
   * Banı kaldırır. Sadece yürürlükteki bir ban kaldırılabilir; zaten kaldırılmış, süresi
   * dolmuş ya da ban olmayan (ör. WARN) bir kayıt için hata verir.
   */
  public lift(
    moderatorId: string,
    reason: string,
    now: Date = new Date(),
  ): void {
    if (!this.isActiveAt(now)) {
      throw new Error('Only an active ban can be lifted');
    }
    if (!moderatorId) {
      throw new Error('Moderator is required to lift a ban');
    }
    if (!reason || reason.trim().length === 0) {
      throw new Error('A reason is required to lift a ban');
    }

    this.props.liftedAt = now;
    this.props.liftedBy = moderatorId;
    this.props.liftReason = reason.trim();
    this.updatedAt = now;
  }

  public static create(props: {
    userId: string;
    action: ModerationAction;
    reason: string;
    moderatorId: string;
    banUntil?: Date;
  }): UserBan {
    const id = this.generateId();
    return new UserBan(id, {
      userId: props.userId,
      action: props.action,
      reason: props.reason,
      moderatorId: props.moderatorId,
      banUntil: props.banUntil,
    });
  }

  public static restore(
    id: string,
    props: UserBanProps,
    createdAt: Date,
    updatedAt?: Date,
  ): UserBan {
    return new UserBan(id, props, createdAt, updatedAt);
  }

  private static generateId(): string {
    return `ban_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
