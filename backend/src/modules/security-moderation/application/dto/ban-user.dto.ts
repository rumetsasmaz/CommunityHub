import {
  IsString,
  IsIn,
  IsDateString,
  MinLength,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { ModerationAction } from '../../domain/enums/moderation-action.enum';
import { BAN_ACTIONS } from '../../domain/entities/user-ban.entity';

export class BanUserDto {
  /** Sadece ban türleri: uyarı ya da içerik işlemleri bu endpoint'ten verilemez. */
  @IsIn(BAN_ACTIONS)
  action: ModerationAction;

  @IsString()
  @MinLength(3)
  @MaxLength(500)
  reason: string;

  /** Süreli ban ve askıya almada zorunlu; kalıcı banda verilmez. */
  @ValidateIf(
    (dto: BanUserDto) => dto.action !== ModerationAction.BAN_USER_PERMANENT,
  )
  @IsDateString()
  banUntil?: string;
}
