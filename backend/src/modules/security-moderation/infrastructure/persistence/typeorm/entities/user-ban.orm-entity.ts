import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { ModerationAction } from '../../../../domain/enums/moderation-action.enum';

@Entity('user_bans')
@Index(['tenantId'])
@Index(['tenantId', 'userId', 'createdAt'])
export class UserBanOrmEntity {
  @PrimaryColumn('varchar')
  id: string;

  @Column('uuid', { name: 'tenant_id' })
  tenantId: string;

  @Column('varchar')
  userId: string;

  @Column('enum', { enum: ModerationAction })
  action: ModerationAction;

  @Column('text')
  reason: string;

  @Column('varchar')
  moderatorId: string;

  @Column('timestamp', { nullable: true })
  banUntil: Date | null;

  @Column('timestamp', { nullable: true })
  liftedAt: Date | null;

  @Column('varchar', { nullable: true })
  liftedBy: string | null;

  @Column('text', { nullable: true })
  liftReason: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
