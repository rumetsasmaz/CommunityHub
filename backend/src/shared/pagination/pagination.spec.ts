import { BadRequestException } from '@nestjs/common';
import {
  PaginatedResponseDto,
  PaginationQueryDto,
  paginationPipe,
  toOffset,
} from './pagination';

const parse = (query: object) =>
  paginationPipe.transform(query, {
    type: 'query',
    metatype: PaginationQueryDto,
  }) as Promise<PaginationQueryDto>;

describe('paginationPipe + PaginationQueryDto', () => {
  it('parametre yoksa varsayılanlar: 1. sayfa, 20 kayıt', async () => {
    expect(await parse({})).toMatchObject({ page: 1, limit: 20 });
  });

  it('metni sayıya çevirir: ?page=2&limit=10', async () => {
    const q = await parse({ page: '2', limit: '10' });
    expect(q).toMatchObject({ page: 2, limit: 10 });
    expect(toOffset(q)).toBe(10);
  });

  it.each<[object, string]>([
    [{ limit: '10000' }, 'çok büyük limit'],
    [{ limit: '0' }, 'sıfır limit'],
    [{ page: '0' }, 'sıfırıncı sayfa'],
    [{ page: 'abc' }, 'sayı olmayan sayfa'],
    [{ sort: 'x' }, 'bilinmeyen parametre'],
  ])('%j reddedilir (%s)', async (query) => {
    await expect(parse(query)).rejects.toBeInstanceOf(BadRequestException);
  });
});

describe('PaginatedResponseDto', () => {
  it('meta alanlarını hesaplar', () => {
    const res = new PaginatedResponseDto(['a', 'b'], 25, 2, 10);
    expect(res.meta).toEqual({
      page: 2,
      limit: 10,
      total: 25,
      totalPages: 3,
      hasNext: true,
      hasPrev: true,
    });
  });

  it('boş listede sonraki sayfa yok', () => {
    expect(new PaginatedResponseDto([], 0, 1, 20).meta).toMatchObject({
      totalPages: 0,
      hasNext: false,
      hasPrev: false,
    });
  });
});
