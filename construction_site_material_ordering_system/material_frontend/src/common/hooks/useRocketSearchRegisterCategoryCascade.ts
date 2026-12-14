/**
 * @file 등록 모달 — category cascade reset (추가·수정 공통)
 * @description 원문은 category1/2/3에 직접 저장 (category*Raw 없음)
 */
import { useEffect } from 'react';
import type { UseFormSetValue } from 'react-hook-form';

const DIRECT_1 = '*-/*1';
const DIRECT_2 = '*-/*2';
const DIRECT_3 = '*-/*3';

type Params = {
  mode: 'search' | 'direct';
  directDepth?: 1 | 2 | 3 | null;
  category1: string | null | undefined;
  category2: string | null | undefined;
  category3: string | null | undefined;
  category1LevelComplete: boolean;
  category2LevelComplete: boolean;
  category2NeedsSelection: boolean;
  setValue: UseFormSetValue<any>;
  isInitializingRef: React.MutableRefObject<boolean>;
  isCascadeAutoFillRef: React.MutableRefObject<boolean>;
  userEditedCategoriesRef: React.MutableRefObject<boolean>;
  setSelectMaterial: (v: null) => void;
  setMode: (mode: 'search' | 'direct') => void;
  setDirectDepth: (depth: 1 | 2 | 3 | null) => void;
};

export const useRocketSearchRegisterCategoryCascade = ({
  mode,
  directDepth,
  category1,
  category2,
  category3,
  category1LevelComplete,
  category2LevelComplete,
  category2NeedsSelection,
  setValue,
  isInitializingRef,
  isCascadeAutoFillRef,
  userEditedCategoriesRef,
  setSelectMaterial,
  setMode,
  setDirectDepth,
}: Params) => {
  const skipCascade = () => {
    if (isInitializingRef.current) return true;
    if (isCascadeAutoFillRef.current) {
      isCascadeAutoFillRef.current = false;
      return true;
    }
    return false;
  };

  const markUserEdit = () => {
    userEditedCategoriesRef.current = true;
    setSelectMaterial(null);
    setValue('pickedMaterialId', null);
  };

  // cat1 변경 → 하위 초기화
  useEffect(() => {
    if (mode !== 'search') return;
    if (skipCascade()) return;

    markUserEdit();
    setValue('category2', null);
    setValue('category3', null);

    if (category1 === DIRECT_1) {
      setMode('direct');
      setDirectDepth(1);
      setValue('category1', null);
    }
  }, [category1]);

  // cat1 미완료(원문 pending)인데 하위 값 남아 있으면 제거
  useEffect(() => {
    if (mode !== 'search') return;
    if (isInitializingRef.current) return;
    if (category1LevelComplete) return;
    if (!category2 && !category3) return;

    isCascadeAutoFillRef.current = true;
    setValue('category2', null);
    setValue('category3', null);
    setSelectMaterial(null);
  }, [category1LevelComplete]);

  // cat2 변경
  useEffect(() => {
    if (mode !== 'search') return;
    if (skipCascade()) return;

    markUserEdit();
    setValue('category3', null);

    if (category2 === DIRECT_2) {
      setMode('direct');
      setDirectDepth(2);
      setValue('category2', null);
    }
  }, [category2]);

  // cat2 미완료인데 cat3 값 남아 있으면 제거
  useEffect(() => {
    if (mode !== 'search') return;
    if (isInitializingRef.current) return;
    if (!category2NeedsSelection || category2LevelComplete) return;
    if (!category3) return;

    isCascadeAutoFillRef.current = true;
    setValue('category3', null);
    setSelectMaterial(null);
  }, [category2LevelComplete, category2NeedsSelection]);

  // cat3 → 직접입력 depth3
  useEffect(() => {
    if (category3 !== DIRECT_3) return;
    if (isInitializingRef.current) return;

    markUserEdit();
    setMode('direct');
    setDirectDepth(3);
    setValue('category3', null);
  }, [category3]);

  // cat3 변경 시 선택 자재 초기화
  useEffect(() => {
    if (mode !== 'search') return;
    if (skipCascade()) return;
    markUserEdit();
  }, [category3]);

  // direct — 상위 비우면 하위 초기화
  useEffect(() => {
    if (mode !== 'direct') return;
    if (isInitializingRef.current) return;

    if (!category1) {
      setValue('category2', null);
      setValue('category3', null);
    }
    if (!category2) {
      setValue('category3', null);
    }
  }, [category1, category2, mode]);
};
