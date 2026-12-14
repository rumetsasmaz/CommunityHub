import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { User } from '../../domain/entities/user.entity';

/**
 * Başka kullanıcılara gösterilebilen profil bilgisi.
 * Bilerek dışarıda bırakılanlar: e-posta, roller, hesap durumu, tenant.
 * Bunlar yalnızca kullanıcının kendisine (GET /users/me) ve adminlere (GET /users/:id) döner.
 */
export class PublicUserProfileDto {
  @ApiProperty({ example: '5f2fece5-1e41-4fd2-b45f-67b718d7a045' })
  id: string;

  @ApiProperty({ example: 'Ayşe Yılmaz' })
  displayName: string;

  @ApiPropertyOptional({ example: 'https://example.com/avatar.png' })
  avatarUrl?: string;

  @ApiPropertyOptional({ example: 'Topluluk etkinliklerini seviyorum.' })
  bio?: string;

  @ApiProperty({ description: 'Üyelik tarihi' })
  createdAt: Date;

  static fromDomain(user: User): PublicUserProfileDto {
    return {
      id: user.id,
      displayName: user.displayName.value,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      createdAt: user.createdAt,
    };
  }
}
