/**
 * @file 등록 모달 수정 — 초기 form 값 1회 preload (원문 모달 없음)
 */
import { useEffect, useRef, useState } from 'react';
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

type Params = {
  enabled: boolean;
  restoreKey: string;
  stored: StoredItem | undefined;
  setValue: UseFormSetValue<any>;
  categoryList1?: MaterialSearchCategoryItem[];
  categoryList2?: MaterialSearchCategoryItem[];
  categoryList3?: MaterialSearchCategoryItem[];
  ctList1: Array<{ value: string }> | undefined;
  ctList2: Array<{ value: string }> | undefined;
  ctList3: Array<{ value: string }> | undefined;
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
  openRawVariantModal?: (
    level: 1 | 2 | 3,
    normValue: string,
    options?: { selectedRaw?: string | null; cancelClearsNorm?: boolean },
  ) => void;
};

const syncLevelOnce = (
  list: MaterialSearchCategoryItem[] | undefined,
  options: Array<{ value: string }> | undefined,
  stored: StoredItem | undefined,
  level: 1 | 2 | 3,
  setValue: UseFormSetValue<any>,
  isCascadeAutoFillRef: React.MutableRefObject<boolean>,
  needsSelection = true,
) => {
  if (!stored) return;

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

  const storedForLevel = stored[catKey] as string | null | undefined;
  const storedNormForLevel = stored[formKey] as string | null | undefined;
  const autoValue = resolveRocketSearchAutoCategoryValue(options);
  if (
    autoValue !== undefined &&
    autoValue !== null &&
    !storedForLevel?.trim() &&
    !storedNormForLevel?.trim()
  ) {
    isCascadeAutoFillRef.current = true;
    setValue(normField, autoValue);
  }
};

export const useRocketSearchRegisterEditRestore = ({
  enabled,
  restoreKey,
  stored,
  setValue,
  categoryList1,
  categoryList2,
  categoryList3,
  ctList1,
  ctList2,
  ctList3,
  category1LevelComplete,
  category2LevelComplete,
  category3LevelComplete,
  category2NeedsSelection,
  category3NeedsSelection,
  isInitializingRef,
  isCascadeAutoFillRef,
}: Params) => {
  const doneRef = useRef(false);
  const lastKeyRef = useRef('');
  const [isRestoreComplete, setIsRestoreComplete] = useState(!enabled);

  useEffect(() => {
    if (lastKeyRef.current !== restoreKey) {
      lastKeyRef.current = restoreKey;
      doneRef.current = false;
      setIsRestoreComplete(false);
    }
    if (!enabled) {
      doneRef.current = false;
      setIsRestoreComplete(true);
    }
  }, [enabled, restoreKey]);

  useEffect(() => {
    if (!enabled || doneRef.current || !stored) return;
    syncLevelOnce(categoryList1, ctList1, stored, 1, setValue, isCascadeAutoFillRef);
  }, [enabled, stored, categoryList1, ctList1]);

  useEffect(() => {
    if (!enabled || doneRef.current || !stored || !category1LevelComplete) return;
    syncLevelOnce(
      categoryList2,
      ctList2,
      stored,
      2,
      setValue,
      isCascadeAutoFillRef,
      category2NeedsSelection,
    );
  }, [enabled, stored, categoryList2, ctList2, category1LevelComplete, category2NeedsSelection]);

  useEffect(() => {
    if (!enabled || doneRef.current || !stored || !category2LevelComplete) return;
    syncLevelOnce(
      categoryList3,
      ctList3,
      stored,
      3,
      setValue,
      isCascadeAutoFillRef,
      category3NeedsSelection,
    );
  }, [enabled, stored, categoryList3, ctList3, category2LevelComplete, category3NeedsSelection]);

  useEffect(() => {
    if (!enabled || doneRef.current) return;
    if (!categoryList1?.length) return;
    if (
      !category1LevelComplete ||
      !category2LevelComplete ||
      !category3LevelComplete
    ) {
      return;
    }
    if (category2NeedsSelection && categoryList2 === undefined) return;
    if (category3NeedsSelection && categoryList3 === undefined) return;

    doneRef.current = true;
    const t = window.setTimeout(() => {
      isInitializingRef.current = false;
      setIsRestoreComplete(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, [
    enabled,
    categoryList1,
    categoryList2,
    categoryList3,
    category1LevelComplete,
    category2LevelComplete,
    category3LevelComplete,
    category2NeedsSelection,
    category3NeedsSelection,
  ]);

  return { isRestoreComplete };
};
