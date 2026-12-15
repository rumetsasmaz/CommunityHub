import { ValidationPipe } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

/**
 * Projedeki tüm sayfalı listeler için ortak kalıp.
 *
 * İstek:  ?page=2&limit=10        (page 1'den başlar, limit en fazla 100)
 * Cevap:  { data: [...], meta: { page, limit, total, totalPages, hasNext, hasPrev } }
 *
 * Görev aramaları bu şekli zaten kullanıyordu; buraya taşınıp ortak yapıldı.
 */
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export class PaginationQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_PAGE_SIZE)
  limit: number = DEFAULT_PAGE_SIZE;
}

export class PaginatedResponseDto<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };

  constructor(data: T[], total: number, page: number, limit: number) {
    const totalPages = Math.ceil(total / limit);
    this.data = data;
    this.meta = {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }
}

/** Kaç kayıt atlanacak: 1. sayfa → 0, 2. sayfa → limit, ... */
export function toOffset({ page, limit }: PaginationQueryDto): number {
  return (page - 1) * limit;
}

/**
 * Query parametrelerini DTO'ya çevirip doğrular. `transform: true` sayesinde
 * "2" metni 2 sayısına döner ve varsayılan değerler (page=1, limit=20) uygulanır.
 * Projede global ValidationPipe olmadığı için sayfalı endpoint'ler bunu kullanır:
 * `@Query(paginationPipe) query: PaginationQueryDto`
 */
export const paginationPipe = new ValidationPipe({
  transform: true,
  whitelist: true,
  forbidNonWhitelisted: true,
});
