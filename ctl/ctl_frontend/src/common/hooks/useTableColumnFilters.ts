/**
 * @file 테이블 헤더 다중 컬럼 필터 상태
 * @description draft(입력중) / applied(검색 버튼·Enter 반영) 분리. 실제 목록 필터 연동은 호출부에서 appliedFilters 사용.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type TableColumnFilters = Record<string, string>;

const buildEmptyFilters = (keys: string[]): TableColumnFilters =>
  Object.fromEntries(keys.map((key) => [key, '']));

const mergeFilters = (
  keys: string[],
  partial?: TableColumnFilters,
): TableColumnFilters => ({
  ...buildEmptyFilters(keys),
  ...(partial ?? {}),
});

export interface UseTableColumnFiltersResult {
  /** 입력창에 바인딩하는 임시 값 */
  draftFilters: TableColumnFilters;
  /** 검색 적용된 값 (다중 컬럼 AND 조건용) */
  appliedFilters: TableColumnFilters;
  /** 특정 컬럼 draft 변경 */
  setDraftFilter: (key: string, value: string) => void;
  /** 해당 컬럼만 검색 적용 — 갱신된 applied 맵 반환 */
  applyColumnFilter: (key: string) => TableColumnFilters;
  /** 현재 draft 전체를 검색 적용 */
  applyAllFilters: () => TableColumnFilters;
  /** draft·applied 초기화 */
  resetFilters: () => void;
  /** 적용된 필터 중 비어 있지 않은 항목 */
  activeAppliedFilters: TableColumnFilters;
}

/**
 * 헤더 아래 컬럼별 검색창용 다중 필터 상태
 * @param columnKeys 필터 대상 컬럼 id 목록
 * @param syncedFilters URL 등 외부에서 내려온 적용 필터 (변경 시 draft/applied 동기화)
 */
export const useTableColumnFilters = (
  columnKeys: string[],
  syncedFilters?: TableColumnFilters,
): UseTableColumnFiltersResult => {
  const keysSignature = columnKeys.join('\0');
  const syncedSignature = useMemo(() => {
    if (!syncedFilters) return '';
    return columnKeys
      .map((key) => `${key}=${syncedFilters[key] ?? ''}`)
      .join('\0');
  }, [columnKeys, syncedFilters]);

  const initial = useMemo(
    () => mergeFilters(columnKeys, syncedFilters),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 시그니처로만 재생성
    [keysSignature, syncedSignature],
  );

  const [draftFilters, setDraftFilters] =
    useState<TableColumnFilters>(initial);
  const [appliedFilters, setAppliedFilters] =
    useState<TableColumnFilters>(initial);

  // setState 직후에도 최신 값을 읽을 수 있도록 ref 동기화 (검색 직후 API 조립용)
  const draftFiltersRef = useRef(draftFilters);
  const appliedFiltersRef = useRef(appliedFilters);
  draftFiltersRef.current = draftFilters;
  appliedFiltersRef.current = appliedFilters;

  // 컬럼 키·외부 동기화 값이 바뀌면 draft·applied 맞춤
  useEffect(() => {
    setDraftFilters(initial);
    setAppliedFilters(initial);
    draftFiltersRef.current = initial;
    appliedFiltersRef.current = initial;
  }, [initial]);

  const setDraftFilter = useCallback((key: string, value: string) => {
    setDraftFilters((prev) => {
      const next = { ...prev, [key]: value };
      draftFiltersRef.current = next;
      return next;
    });
  }, []);

  /** 해당 컬럼 draft → applied 반영. 반환값은 반드시 applied 맵 (API searchField 조립용) */
  const applyColumnFilter = useCallback((key: string) => {
    const nextValue = (draftFiltersRef.current[key] ?? '').trim();
    const nextApplied = {
      ...appliedFiltersRef.current,
      [key]: nextValue,
    };
    appliedFiltersRef.current = nextApplied;
    setAppliedFilters(nextApplied);
    return nextApplied;
  }, []);

  const applyAllFilters = useCallback(() => {
    const current = draftFiltersRef.current;
    const next: TableColumnFilters = {};
    for (const key of Object.keys(current)) {
      next[key] = (current[key] ?? '').trim();
    }
    appliedFiltersRef.current = next;
    setAppliedFilters(next);
    return next;
  }, []);

  const resetFilters = useCallback(() => {
    const empty = buildEmptyFilters(columnKeys);
    draftFiltersRef.current = empty;
    appliedFiltersRef.current = empty;
    setDraftFilters(empty);
    setAppliedFilters(empty);
  }, [columnKeys]);

  const activeAppliedFilters = useMemo(() => {
    return Object.fromEntries(
      Object.entries(appliedFilters).filter(([, value]) => value.trim() !== ''),
    );
  }, [appliedFilters]);

  return {
    draftFilters,
    appliedFilters,
    setDraftFilter,
    applyColumnFilter,
    applyAllFilters,
    resetFilters,
    activeAppliedFilters,
  };
};
