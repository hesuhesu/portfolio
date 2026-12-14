/**
 * @file 품목변경 — 상세 카테고리 동기화 + 단일 선택지·단일 원문 자동 선택
 */
import { useEffect, useRef } from 'react';
import type { UseFormSetValue } from 'react-hook-form';
import type { MaterialSearchCategoryItem } from '../../interface/material';
import {
  resolveRocketSearchAutoCategoryValue,
  syncRocketSearchStoredCategoryLevel,
} from '../utils/rocketSearchCategoryOptions';

type StoredItem = {
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
  formCategory1?: string | null;
  formCategory2?: string | null;
  formCategory3?: string | null;
};

type CategorySelectHandler = (
  normValue: string,
  previousNorm?: string | null,
) => void;

type Params = {
  stored: StoredItem;
  setValue: UseFormSetValue<any>;
  categoryList1?: MaterialSearchCategoryItem[];
  categoryList2?: MaterialSearchCategoryItem[];
  categoryList3?: MaterialSearchCategoryItem[];
  itemCtList1: Array<{ value: string }> | undefined;
  itemCtList2: Array<{ value: string }> | undefined;
  itemCtList3: Array<{ value: string }> | undefined;
  category1: string | null | undefined;
  category2: string | null | undefined;
  category3: string | null | undefined;
  category1LevelComplete: boolean;
  category2LevelComplete: boolean;
  category3LevelComplete: boolean;
  category2NeedsSelection: boolean;
  category3NeedsSelection: boolean;
  isInitializingRef: React.MutableRefObject<boolean>;
  isCascadeAutoFillRef: React.MutableRefObject<boolean>;
  onCategory1Select?: CategorySelectHandler;
  onCategory2Select?: CategorySelectHandler;
  onCategory3Select?: CategorySelectHandler;
};

const syncLevelOnce = (
  list: MaterialSearchCategoryItem[] | undefined,
  options: Array<{ value: string }> | undefined,
  stored: StoredItem,
  level: 1 | 2 | 3,
  setValue: UseFormSetValue<any>,
  isCascadeAutoFillRef: React.MutableRefObject<boolean>,
  needsSelection = true,
) => {
  const formKey = `formCategory${level}` as keyof StoredItem;
  const catKey = `category${level}` as keyof StoredItem;
  const normField = `category${level}` as 'category1' | 'category2' | 'category3';

  syncRocketSearchStoredCategoryLevel({
    list,
    options,
    storedRaw: stored[catKey] as string | null | undefined,
    storedNorm: stored[formKey] as string | null | undefined,
    normField,
    setValue,
    isCascadeAutoFillRef,
    needsSelection,
  });
};

/** cascade — selectable 1개면 자동 선택 + 원문 확정 콜백 */
const tryAutoSelectSingleOption = (
  options: Array<{ value: string }> | undefined,
  currentValue: string | null | undefined,
  field: 'category1' | 'category2' | 'category3',
  setValue: UseFormSetValue<any>,
  isCascadeAutoFillRef: React.MutableRefObject<boolean>,
  onSelect?: CategorySelectHandler,
) => {
  if (currentValue?.trim()) return;
  const auto = resolveRocketSearchAutoCategoryValue(options);
  if (!auto) return;

  isCascadeAutoFillRef.current = true;
  setValue(field, auto);
  onSelect?.(auto, null);
};

/** 품목변경 진입 — 저장값 동기화 + 하위 단일 선택지 자동 채움 */
export const useRocketSearchItemChangeRestore = ({
  stored,
  setValue,
  categoryList1,
  categoryList2,
  categoryList3,
  itemCtList1,
  itemCtList2,
  itemCtList3,
  category1,
  category2,
  category3,
  category1LevelComplete,
  category2LevelComplete,
  category3LevelComplete,
  category2NeedsSelection,
  category3NeedsSelection,
  isInitializingRef,
  isCascadeAutoFillRef,
  onCategory1Select,
  onCategory2Select,
  onCategory3Select,
}: Params) => {
  const cat1SyncedRef = useRef(false);
  const cat2SyncedRef = useRef(false);
  const cat3SyncedRef = useRef(false);

  useEffect(() => {
    if (cat1SyncedRef.current || !categoryList1?.length) return;
    syncLevelOnce(
      categoryList1,
      itemCtList1,
      stored,
      1,
      setValue,
      isCascadeAutoFillRef,
    );
    cat1SyncedRef.current = true;
  }, [categoryList1, itemCtList1, stored]);

  // stored cat2 — 최초 1회만 (cat1 사용자 변경 후 재적용 금지)
  useEffect(() => {
    if (
      cat2SyncedRef.current ||
      !category1LevelComplete ||
      categoryList2 === undefined
    ) {
      return;
    }
    syncLevelOnce(
      categoryList2,
      itemCtList2,
      stored,
      2,
      setValue,
      isCascadeAutoFillRef,
      category2NeedsSelection,
    );
    cat2SyncedRef.current = true;
  }, [
    categoryList2,
    itemCtList2,
    category1LevelComplete,
    category2NeedsSelection,
    stored,
  ]);

  // stored cat3 — 최초 1회만
  useEffect(() => {
    if (
      cat3SyncedRef.current ||
      !category2LevelComplete ||
      categoryList3 === undefined
    ) {
      return;
    }
    syncLevelOnce(
      categoryList3,
      itemCtList3,
      stored,
      3,
      setValue,
      isCascadeAutoFillRef,
      category3NeedsSelection,
    );
    cat3SyncedRef.current = true;
  }, [
    categoryList3,
    itemCtList3,
    category2LevelComplete,
    category3NeedsSelection,
    stored,
  ]);

  // 초기 sync 완료 후 initializing 해제
  useEffect(() => {
    if (!categoryList1?.length) return;
    if (!category1LevelComplete) return;
    if (category2NeedsSelection && categoryList2 === undefined) return;
    if (category3NeedsSelection && categoryList3 === undefined) return;

    const t = window.setTimeout(() => {
      isInitializingRef.current = false;
    }, 0);
    return () => window.clearTimeout(t);
  }, [
    categoryList1,
    categoryList2,
    categoryList3,
    category1LevelComplete,
    category2NeedsSelection,
    category3NeedsSelection,
  ]);

  // 사용자가 cat1 변경 후 cat2 선택지 1개 — 자동 선택
  useEffect(() => {
    if (isInitializingRef.current) return;
    if (!category1LevelComplete || !categoryList2?.length) return;
    tryAutoSelectSingleOption(
      itemCtList2,
      category2,
      'category2',
      setValue,
      isCascadeAutoFillRef,
      onCategory2Select,
    );
  }, [
    category1LevelComplete,
    categoryList2,
    itemCtList2,
    category2,
    onCategory2Select,
  ]);

  // cat2 확정 후 cat3 선택지 1개 — 자동 선택
  useEffect(() => {
    if (isInitializingRef.current) return;
    if (!category2LevelComplete || !categoryList3?.length) return;
    tryAutoSelectSingleOption(
      itemCtList3,
      category3,
      'category3',
      setValue,
      isCascadeAutoFillRef,
      onCategory3Select,
    );
  }, [
    category2LevelComplete,
    categoryList3,
    itemCtList3,
    category3,
    onCategory3Select,
  ]);
};
