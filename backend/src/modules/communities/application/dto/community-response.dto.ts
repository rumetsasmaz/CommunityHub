import { CommunityVisibility } from 'src/modules/communities/domain/enums/community-visibility.enum';

export class CommunityResponseDto {
  id: string;
  name: string;
  description: string;
  visibility: CommunityVisibility;
  founderId: string;
  logoUrl?: string;
  websiteUrl?: string;
  tenantId?: string;
  /** Sadece giriş yapmış kullanıcıya: bu toplulukta aktif üye mi? */
  isMember?: boolean;
  createdAt: Date;
  updatedAt: Date;
}
