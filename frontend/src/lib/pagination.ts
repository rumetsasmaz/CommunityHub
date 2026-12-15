/**
 * Backend'deki sayfalı listelerin cevap şekli (backend/src/shared/pagination/pagination.ts).
 * İstek: ?page=1&limit=20  (limit en fazla 100)
 */
export interface Paginated<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export const MAX_PAGE_SIZE = 100;
