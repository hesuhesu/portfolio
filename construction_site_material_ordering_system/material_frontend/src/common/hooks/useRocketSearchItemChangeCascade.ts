/**
 * @file 품목변경 — 사용자 cascade reset + 품목 상세 동기화
 * @description 상세 defaultValues 유지, 사용자가 카테고리 변경할 때만 하위 reset
 */
import { useEffect, useRef } from 'react';
import type { UseFormSetValue } from 'react-hook-form';
import { formatComma } from '../utils/formatComma';
import { isItemChangeMaterialSelectReady } from '../utils/itemChangeCategoryDisable';

type MaterialRow = {
  materialId: number;
  typeName?: string;
  supplyName?: string;
  spec?: string;
  specDetail1?: string;
  specDetail2?: string;
  specDetail3?: string;
  size?: string;
  unit?: string;
  vendors?: string;
  unitPrice?: string | number;
};

type Params = {
  setValue: UseFormSetValue<any>;
  category1: string | null | undefined;
  category2: string | null | undefined;
  category3: string | null | undefined;
  materialId: number | null | undefined;
  category1LevelComplete: boolean;
  category2LevelComplete: boolean;
  category3LevelComplete: boolean;
  category2NeedsSelection: boolean;
  category3NeedsSelection: boolean;
  getMaterialSearchMaterial: MaterialRow[] | undefined;
  isInitializingRef: React.MutableRefObject<boolean>;
  isCascadeAutoFillRef: React.MutableRefObject<boolean>;
};

export const useRocketSearchItemChangeCascade = ({
  setValue,
  category1,
  category2,
  category3,
  materialId,
  category1LevelComplete,
  category2LevelComplete,
  category3LevelComplete,
  category2NeedsSelection,
  category3NeedsSelection,
  getMaterialSearchMaterial,
  isInitializingRef,
  isCascadeAutoFillRef,
}: Params) => {
  const userEditedRef = useRef(false);
  const lastSyncedMaterialIdRef = useRef<number | null>(null);
  const prevCat1Ref = useRef<string | null | undefined>(undefined);
  const prevCat2Ref = useRef<string | null | undefined>(undefined);
  const prevCat3Ref = useRef<string | null | undefined>(undefined);

  const resetMaterialDetailFields = () => {
    setValue('typeName', '');
    setValue('supplyName', '');
    setValue('spec', '');
    setValue('specDetail1', '');
    setValue('specDetail2', '');
    setValue('specDetail3', '');
    setValue('size', '');
    setValue('unit', '');
    setValue('vendors', '');
    setValue('unitPrice', '');
  };

  const skipInitCascade = () => {
    if (isInitializingRef.current) return true;
    if (isCascadeAutoFillRef.current) {
      isCascadeAutoFillRef.current = false;
      return true;
    }
    return false;
  };

  const isCatValueChanged = (
    prev: React.MutableRefObject<string | null | undefined>,
    current: string | null | undefined,
  ) => {
    if (prev.current === undefined) {
      prev.current = current;
      return false;
    }
    if (prev.current === current) return false;
    prev.current = current;
    return true;
  };

  // cat1 미완료 시 stale 하위 제거
  useEffect(() => {
    if (isInitializingRef.current) return;
    if (category1LevelComplete) return;
    if (!category2 && !category3) return;

    isCascadeAutoFillRef.current = true;
    setValue('category2', '');
    setValue('category3', '');
    setValue('materialId', null);
    prevCat2Ref.current = '';
    prevCat3Ref.current = '';
    lastSyncedMaterialIdRef.current = null;
    resetMaterialDetailFields();
  }, [category1LevelComplete]);

  // cat2 미완료 시 stale cat3 제거
  useEffect(() => {
    if (isInitializingRef.current) return;
    if (!category2NeedsSelection || category2LevelComplete) return;
    if (!category3) return;

    isCascadeAutoFillRef.current = true;
    setValue('category3', '');
    setValue('materialId', null);
    prevCat3Ref.current = '';
    lastSyncedMaterialIdRef.current = null;
    resetMaterialDetailFields();
  }, [category2LevelComplete, category2NeedsSelection]);

  // cat1 변경 → 하위 전부 초기화 (사용자·원문 확정 모두 — init 제외)
  useEffect(() => {
    if (isInitializingRef.current) {
      prevCat1Ref.current = category1;
      return;
    }
    if (!isCatValueChanged(prevCat1Ref, category1)) return;

    userEditedRef.current = true;
    setValue('category2', '');
    setValue('category3', '');
    setValue('materialId', null);
    prevCat2Ref.current = '';
    prevCat3Ref.current = '';
    lastSyncedMaterialIdRef.current = null;
    resetMaterialDetailFields();
  }, [category1]);

  // cat2 변경 → cat3·품목 초기화
  useEffect(() => {
    if (!isCatValueChanged(prevCat2Ref, category2)) return;
    if (skipInitCascade()) return;

    userEditedRef.current = true;
    isCascadeAutoFillRef.current = true;
    setValue('category3', '');
    setValue('materialId', null);
    prevCat3Ref.current = '';
    lastSyncedMaterialIdRef.current = null;
    resetMaterialDetailFields();
  }, [category2]);

  // cat3 변경 → 품목 초기화
  useEffect(() => {
    if (!isCatValueChanged(prevCat3Ref, category3)) return;
    if (skipInitCascade()) return;

    userEditedRef.current = true;
    setValue('materialId', null);
    lastSyncedMaterialIdRef.current = null;
    resetMaterialDetailFields();
  }, [category3]);

  // 품명 검색 1건 — cat2·cat3 없어도 자동 선택
  useEffect(() => {
    if (isInitializingRef.current) return;
    if (!category1LevelComplete) return;
    if (!getMaterialSearchMaterial?.length) return;
    if (getMaterialSearchMaterial.length !== 1) return;

    const onlyId = Number(getMaterialSearchMaterial[0].materialId);
    if (!Number.isFinite(onlyId)) return;
    if (materialId && Number(materialId) === onlyId) return;

    isCascadeAutoFillRef.current = true;
    setValue('materialId', onlyId);
  }, [
    category1LevelComplete,
    getMaterialSearchMaterial,
    materialId,
    setValue,
    isCascadeAutoFillRef,
    isInitializingRef,
  ]);

  // 품명 select에서 사용자가 직접 선택한 경우에만 상세 필드 동기화
  useEffect(() => {
    if (!materialId) {
      lastSyncedMaterialIdRef.current = null;
      return;
    }

    const numericMaterialId = Number(materialId);
    if (
      userEditedRef.current &&
      lastSyncedMaterialIdRef.current === numericMaterialId
    ) {
      return;
    }

    const selectedMaterial = getMaterialSearchMaterial?.find(
      (item) => Number(item.materialId) === numericMaterialId,
    );
    if (!selectedMaterial) return;

    lastSyncedMaterialIdRef.current = numericMaterialId;
    setValue('typeName', selectedMaterial.typeName ?? '');
    setValue('supplyName', selectedMaterial.supplyName ?? '');
    setValue('spec', selectedMaterial.spec ?? '');
    setValue('specDetail1', selectedMaterial.specDetail1 ?? '');
    setValue('specDetail2', selectedMaterial.specDetail2 ?? '');
    setValue('specDetail3', selectedMaterial.specDetail3 ?? '');
    setValue('size', selectedMaterial.size ?? '');
    setValue('unit', selectedMaterial.unit ?? '');
    setValue('vendors', selectedMaterial.vendors ?? '');
    setValue(
      'unitPrice',
      selectedMaterial.unitPrice === '신규'
        ? '신규'
        : formatComma(selectedMaterial.unitPrice),
    );
  }, [materialId, getMaterialSearchMaterial, setValue]);

  const isMaterialSelectReady = isItemChangeMaterialSelectReady({
    category1LevelComplete,
    getMaterialSearchMaterial,
  });

  return { isMaterialSelectReady };
};
