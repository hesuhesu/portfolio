/**
 * API 조회 파라미터 유효성 — null · undefined · NaN 등 비정상 값일 때 호출 차단
 */

/** null · undefined · NaN 이 아닌 유한 숫자 */
export const isValidApiNumber = (value: unknown): boolean => {
  if (value === null || value === undefined) return false;
  return Number.isFinite(Number(value));
};

/** siteId · materialId 등 양의 정수 ID */
export const isValidApiId = (value: unknown): boolean =>
  isValidApiNumber(value) && Number(value) > 0;

/** siteIds 배열 — 빈 배열·NaN·null·undefined 포함 시 false */
export const areValidSiteIds = (siteIds?: number[] | null): boolean =>
  Array.isArray(siteIds) &&
  siteIds.length > 0 &&
  siteIds.every((id) => isValidApiId(id));

/** limit · pageNo 등 페이지네이션 숫자 */
export const isValidApiPagination = (
  limit: unknown,
  pageNo: unknown,
): boolean => isValidApiId(limit) && isValidApiId(pageNo);

/** 단일 siteId → API siteIds 배열 (무효 시 빈 배열) */
export const resolveSiteIdsParam = (siteId: unknown): number[] =>
  isValidApiId(siteId) ? [Number(siteId)] : [];
