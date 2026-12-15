import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { PaginationQueryDto } from 'src/shared/pagination/pagination';
import { PostStatus } from '../../domain/enums/post-status.enum';

/** GET /activity-feed/posts?page=1&limit=20&authorId=...&status=... */
export class GetSocialPostsQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsUUID()
  authorId?: string;

  @IsOptional()
  @IsEnum(PostStatus)
  status?: PostStatus;
}
