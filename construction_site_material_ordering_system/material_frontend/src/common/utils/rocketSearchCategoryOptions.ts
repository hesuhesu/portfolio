/**
 * @file 로켓검색 카테고리 select 옵션 (정규 표시값만 — 원문 variant 없음)
 */
import type { UseFormSetValue } from 'react-hook-form';
import type { MaterialSearchCategoryItem } from '../../interface/material';
import { parsingCategoryList } from './parsingCategoryList';

export type RocketSearchCategoryOption = {
  value: string;
  label: string;
  meta?: MaterialSearchCategoryItem;
  isCustomInput?: boolean;
};

const DIRECT_TOKENS = new Set(['*-/*1', '*-/*2', '*-/*3']);

const displayLabel = (item: MaterialSearchCategoryItem): string => {
  const raw = item.category ?? '';
  if (!raw) return '-';
  return parsingCategoryList(raw) || raw;
};

/** select 옵션 — value/label = 카테고리 표시값 */
export const buildRocketSearchNormOptions = (
  list: MaterialSearchCategoryItem[] | undefined,
  depth?: number,
  mode: 'search' | 'direct' = 'search',
  directTokens?: { d1: string; d2: string; d3: string },
): RocketSearchCategoryOption[] => {
  if (!list?.length) return [];

  const seen = new Set<string>();
  let base: RocketSearchCategoryOption[] = [];

  for (const item of list) {
    const value = (item.category ?? '').trim();
    const dedupeKey = value || displayLabel(item);
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    base.push({
      value,
      label: displayLabel(item),
      meta: item,
    });
  }

  if (depth === 2 || depth === 3) {
    base = base.sort((a, b) =>
      String(a.label).localeCompare(String(b.label), 'ko', {
        numeric: true,
        sensitivity: 'base',
      }),
    );
  }

  if (mode === 'search' && directTokens) {
    base.push({
      value:
        depth === 1
          ? directTokens.d1
          : depth === 2
            ? directTokens.d2
            : directTokens.d3,
      label: '✍ 직접 입력',
      isCustomInput: true,
    });
  }

  return base;
};

export const findRocketSearchCategoryMeta = (
  list: MaterialSearchCategoryItem[] | undefined,
  selectedValue: string | null | undefined,
): MaterialSearchCategoryItem | undefined => {
  if (!list?.length || selectedValue == null) return undefined;
  const v = String(selectedValue).trim();
  if (!v) return undefined;
  const parsed = parsingCategoryList(v) || v;
  return list.find((item) => {
    const c = (item.category ?? '').trim();
    if (c === v || c === parsed) return true;
    const label = parsingCategoryList(c) || c;
    return label === v || label === parsed;
  });
};

/** cascade·품목검색 — 선택값 그대로(또는 파싱) 전달 */
export const resolveRocketSearchCascadeParent = (
  list: MaterialSearchCategoryItem[] | undefined,
  selectedValue: string | null | undefined,
): string => {
  if (selectedValue == null) return '';
  const v = String(selectedValue).trim();
  if (!v || DIRECT_TOKENS.has(v)) return '';

  const meta = findRocketSearchCategoryMeta(list, v);
  if (meta?.category?.trim()) return meta.category.trim();
  return parsingCategoryList(v) || v;
};

/** @deprecated */
export const resolveRocketSearchRawCategory = (
  list: MaterialSearchCategoryItem[] | undefined,
  selectedValue: string | null | undefined,
): string => resolveRocketSearchCascadeParent(list, selectedValue);

export const isRocketSearchDirectToken = (
  value: string | null | undefined,
): boolean => DIRECT_TOKENS.has(String(value ?? '').trim());

export const isRocketSearchCategoryLevelComplete = (
  norm: string | null | undefined,
): boolean => {
  if (norm == null || norm === '') return false;
  if (DIRECT_TOKENS.has(String(norm))) return false;
  return true;
};

export const isRocketSearchCategoryNeedsSelection = (
  options: Array<{ value: string }> | undefined,
  allowEmptyOption = false,
): boolean => {
  if (!options?.length) return false;
  const selectable = options.filter((o) => {
    if (DIRECT_TOKENS.has(o.value)) return false;
    if (!allowEmptyOption && o.value === '') return false;
    return true;
  });
  return selectable.length > 1;
};

export type SyncRocketSearchStoredCategoryLevelParams = {
  list: MaterialSearchCategoryItem[] | undefined;
  options: Array<{ value: string; label?: string }> | undefined;
  storedRaw: string | null | undefined;
  storedNorm: string | null | undefined;
  storedRawFallback?: string | null | undefined;
  normField: 'category1' | 'category2' | 'category3';
  setValue: UseFormSetValue<any>;
  isCascadeAutoFillRef: React.MutableRefObject<boolean>;
  needsSelection?: boolean;
};

/** 수정 진입 — 저장값을 select option value로 동기화 */
export const syncRocketSearchStoredCategoryLevel = ({
  list,
  options,
  storedRaw,
  storedNorm,
  storedRawFallback,
  normField,
  setValue,
  isCascadeAutoFillRef,
  needsSelection = true,
}: SyncRocketSearchStoredCategoryLevelParams) => {
  const rawCandidate = (storedRawFallback || storedRaw)?.trim();
  const normCandidate = storedNorm?.trim();
  if (!rawCandidate && !normCandidate) return;
  if (needsSelection && !options?.length && !list?.length) return;

  isCascadeAutoFillRef.current = true;

  const meta =
    (normCandidate
      ? findRocketSearchCategoryMeta(list, normCandidate)
      : undefined) ??
    (rawCandidate
      ? findRocketSearchCategoryMeta(list, rawCandidate)
      : undefined);

  const formValue =
    meta?.category?.trim() ||
    options?.find(
      (o) =>
        o.value === rawCandidate ||
        o.value === normCandidate ||
        o.label === normCandidate ||
        o.label === parsingCategoryList(rawCandidate || ''),
    )?.value ||
    parsingCategoryList(rawCandidate || '') ||
    rawCandidate ||
    normCandidate ||
    '';

  if (formValue) setValue(normField, formValue);
};

export const resolveRocketSearchCategorySelectLabel = (
  list: MaterialSearchCategoryItem[] | undefined,
  categoryValue: string | null | undefined,
  options?: Array<{ value: string; label: string }>,
): string => {
  const v = categoryValue?.trim();
  if (!v) return '';
  if (isRocketSearchDirectToken(v)) return '';

  const fromOpt = options?.find((o) => o.value === v)?.label;
  if (fromOpt) return fromOpt;

  const meta = findRocketSearchCategoryMeta(list, v);
  if (meta) return displayLabel(meta);

  return parsingCategoryList(v) || v;
};

export const resolveRocketSearchAutoCategoryValue = (
  options: Array<{ value: string }> | undefined,
): string | null => {
  if (!options?.length) return null;
  const selectable = options.filter(
    (o) => o.value !== '' && !DIRECT_TOKENS.has(o.value),
  );
  if (selectable.length !== 1) return null;
  return selectable[0].value;
};

/** 하위 호환 — 미사용 stub */
export const parseRocketSearchRawVariants = () => [] as string[];
export const getRocketSearchRawVariants = () => null as string[] | null;
export const resolveRocketSearchAutoRawVariant = () => null as string | null;
export const isRocketSearchRawVariantPending = () => false;
export const getRocketSearchCategoryRawHintProps = () => null;
export const resolveRocketSearchCategoryNormKey = (
  list: MaterialSearchCategoryItem[] | undefined,
  categoryValue: string | null | undefined,
) => resolveRocketSearchCascadeParent(list, categoryValue);
export const isRocketSearchFormValueInOptions = (
  options: Array<{ value: string }> | undefined,
  value: string | null | undefined,
) => Boolean(value && options?.some((o) => o.value === value));
