/**
 * @file 테이블 컬럼 필터 → API `searchField` 직렬화 공통 유틸
 * @description
 *  - `TableColumnFilterRow` + `useTableColumnFilters` 로 만들어진 `Record<key,value>` 필터를
 *    서버 스펙(`searchField: [{ key, value }]`) 배열로 정규화·변환한다.
 *  - URL 쿼리에는 배열 그대로 저장하고, 실제 API 호출 시점에만 `JSON.stringify` 로 전송한다.
 *  - 데일리 리포트에서 검증된 패턴을 다른 목록 API 로 확장하기 위해 공통화.
 * @see filterRowsByColumnFilters.ts — API 미연동/로컬 목록 필터
 * @see useTableColumnFilters.ts — draft/applied 헤더 필터 상태
 */

export type SearchFieldItem = { key: string; value: string };

/**
 * 컬럼 필터 Record → searchField 배열
 * 빈 값(공백 포함)은 제외한다.
 */
export const toSearchField = (
  filters: Record<string, string>,
): SearchFieldItem[] =>
  Object.entries(filters ?? {})
    .map(([key, value]) => ({ key, value: (value ?? '').trim() }))
    .filter((item) => item.value !== '');

/**
 * URL 쿼리/API 파라미터 등으로 온 searchField 값을 배열로 정규화한다.
 * - undefined/null/빈 문자열 → []
 * - 배열 → 그대로
 * - 문자열(JSON) → 파싱 성공 시 배열, 실패/타입 다름 → []
 */
export const normalizeSearchField = (
  searchField?: SearchFieldItem[] | string | null,
): SearchFieldItem[] => {
  if (!searchField) return [];
  if (Array.isArray(searchField)) return searchField;
  try {
    const parsed = JSON.parse(searchField);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/**
 * searchField 배열/문자열 → 컬럼 필터 Record 로 복원
 * (URL 쿼리에서 페이지·리스트 컴포넌트로 넘길 때 사용)
 */
export const fromSearchField = (
  searchField?: SearchFieldItem[] | string | null,
): Record<string, string> => {
  const items = normalizeSearchField(searchField);
  return Object.fromEntries(items.map((item) => [item.key, item.value]));
};

/**
 * API query params 조립 — 빈 문자열/null/undefined 제외 + searchField JSON 직렬화
 * (LocalDate 등 빈 문자열이 Spring 바인딩을 깨는 것 방지)
 */
export const buildSearchFieldQueryParams = <
  T extends Record<string, unknown>,
>(
  data?: T & { searchField?: SearchFieldItem[] | string | null },
): Record<string, string | number | boolean> => {
  const { searchField, ...rest } = data ?? {};
  const params: Record<string, string | number | boolean> = {};

  Object.entries(rest).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') return;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      params[key] = value;
    }
  });

  const searchFieldParam = serializeSearchFieldParam(searchField);
  if (searchFieldParam) {
    params.searchField = searchFieldParam;
  }

  return params;
};

/**
 * API 파라미터에 붙일 searchField 문자열을 만든다.
 * - 배열이 비었거나 파싱 결과가 빈 배열이면 undefined 반환 → 호출부에서 params 스프레드로 제외
 * - 그 외에는 JSON.stringify 결과
 */
export const serializeSearchFieldParam = (
  searchField?: SearchFieldItem[] | string | null,
): string | undefined => {
  const normalized = normalizeSearchField(searchField);
  if (normalized.length === 0) return undefined;
  return JSON.stringify(normalized);
};
