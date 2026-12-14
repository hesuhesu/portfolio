/**
 * @file 등록 모달 — 카테고리 확정 후 품목 자동·수동 선택
 */
import { useEffect } from 'react';

type MaterialRow = {
  materialId: number;
  category1?: string;
  category2?: string;
  category3?: string;
  productName?: string;
  unit?: string;
  unitPrice?: string | number;
  typeName?: string;
  supplyName?: string;
};

type SelectMaterial = {
  materialId: number;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  unit: string;
  unitPrice: string;
};

type Params = {
  mode: 'search' | 'direct';
  isInitializingRef: React.MutableRefObject<boolean>;
  userEditedCategoriesRef: React.MutableRefObject<boolean>;
  getMaterialSearchMaterial: MaterialRow[] | undefined;
  category1LevelComplete: boolean;
  category2LevelComplete: boolean;
  category3LevelComplete: boolean;
  apiCategory1: string;
  apiCategory2: string;
  apiCategory3: string;
  pickedMaterialId: number | string | null | undefined;
  defaultMaterialId?: number | string | null;
  setSelectMaterial: (value: SelectMaterial | null) => void;
};

const toSelectMaterial = (
  row: MaterialRow,
  apiCategory1: string,
  apiCategory2: string,
  apiCategory3: string,
): SelectMaterial => ({
  materialId: row.materialId,
  category1: row.category1 ?? apiCategory1 ?? '',
  category2: row.category2 ?? apiCategory2 ?? '',
  category3: row.category3 ?? apiCategory3 ?? '',
  productName: row.productName ?? '',
  unit: row.unit ?? '',
  unitPrice:
    row.typeName === '신규' && row.supplyName === '미지정'
      ? '신규'
      : String(row.unitPrice ?? ''),
});

/** 카테고리 cascade 완료 후 품목 1건 자동 선택·다건 수동 선택·수정 진입 복원 */
export const useRocketSearchRegisterMaterialSelect = ({
  mode,
  isInitializingRef,
  userEditedCategoriesRef,
  getMaterialSearchMaterial,
  category1LevelComplete,
  category2LevelComplete,
  category3LevelComplete,
  apiCategory1,
  apiCategory2,
  apiCategory3,
  pickedMaterialId,
  defaultMaterialId,
  setSelectMaterial,
}: Params) => {
  const isCategoryComplete =
    category1LevelComplete &&
    category2LevelComplete &&
    category3LevelComplete;

  // 신규 추가 — 단일 결과 자동 확정
  useEffect(() => {
    if (mode !== 'search') return;
    if (isInitializingRef.current) return;
    if (!isCategoryComplete) return;
    if (!getMaterialSearchMaterial?.length) return;

    if (getMaterialSearchMaterial.length === 1) {
      setSelectMaterial(
        toSelectMaterial(
          getMaterialSearchMaterial[0],
          apiCategory1,
          apiCategory2,
          apiCategory3,
        ),
      );
    }
  }, [
    mode,
    getMaterialSearchMaterial,
    isCategoryComplete,
    apiCategory1,
    apiCategory2,
    apiCategory3,
    setSelectMaterial,
  ]);

  // 수정 진입 — 저장된 materialId 복원
  useEffect(() => {
    if (!defaultMaterialId || defaultMaterialId === 'nope') return;
    if (mode !== 'search' || isInitializingRef.current) return;
    if (userEditedCategoriesRef.current) return;
    if (!isCategoryComplete) return;
    if (!getMaterialSearchMaterial?.length) return;

    const targetId = Number(defaultMaterialId);
    const found = getMaterialSearchMaterial.find(
      (m) => Number(m.materialId) === targetId,
    );
    const pick =
      found ??
      (getMaterialSearchMaterial.length === 1
        ? getMaterialSearchMaterial[0]
        : null);
    if (!pick) return;

    setSelectMaterial(
      toSelectMaterial(pick, apiCategory1, apiCategory2, apiCategory3),
    );
  }, [
    defaultMaterialId,
    mode,
    getMaterialSearchMaterial,
    isCategoryComplete,
    apiCategory1,
    apiCategory2,
    apiCategory3,
    setSelectMaterial,
    userEditedCategoriesRef,
  ]);

  // 다건 결과 — 사용자가 품목 select에서 선택
  useEffect(() => {
    if (mode !== 'search') return;
    if (!isCategoryComplete) return;
    if (!getMaterialSearchMaterial?.length) return;
    if (!pickedMaterialId) return;

    const found = getMaterialSearchMaterial.find(
      (m) => Number(m.materialId) === Number(pickedMaterialId),
    );
    if (!found) return;

    setSelectMaterial(
      toSelectMaterial(found, apiCategory1, apiCategory2, apiCategory3),
    );
  }, [
    mode,
    pickedMaterialId,
    getMaterialSearchMaterial,
    isCategoryComplete,
    apiCategory1,
    apiCategory2,
    apiCategory3,
    setSelectMaterial,
  ]);

  const materialSelectOptions =
    isCategoryComplete && (getMaterialSearchMaterial?.length ?? 0) > 1
      ? Array.from(
          new Map(
            (getMaterialSearchMaterial ?? []).map((item) => [
              item.materialId,
              {
                value: String(item.materialId),
                label: item.productName ?? '',
              },
            ]),
          ).values(),
        )
      : [];

  const showMaterialSelect = materialSelectOptions.length > 0;

  return { materialSelectOptions, showMaterialSelect };
};
