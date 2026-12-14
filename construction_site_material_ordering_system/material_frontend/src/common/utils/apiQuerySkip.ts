import type { DefaultResType } from '../types/response';
import {
  areValidSiteIds,
  isValidApiId,
  isValidApiPagination,
} from './apiQueryGate';

/** 유효하지 않은 조회 파라미터 — 네트워크 호출 없이 빈 목록 응답 */
export const emptyListApiResponse = (): DefaultResType =>
  ({
    data: { code: '0000', result: [] },
    status: 200,
  }) as DefaultResType;

export const shouldSkipSiteIdsQuery = (
  siteIds: number[],
  limit?: unknown,
  pageNo?: unknown,
): boolean => {
  if (!areValidSiteIds(siteIds)) return true;
  if (limit != null || pageNo != null) {
    return !isValidApiPagination(limit, pageNo);
  }
  return false;
};

export const shouldSkipSiteIdQuery = (siteId: unknown): boolean =>
  !isValidApiId(siteId);
