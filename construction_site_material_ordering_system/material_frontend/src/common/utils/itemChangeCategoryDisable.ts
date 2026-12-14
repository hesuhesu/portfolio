/**
 * @file 품목변경 카테고리 select disable 판단
 * @description cat2·cat3 둘 다 본다. 이미 값이 있으면 목록 건수와 무관하게 활성.
 */

type CategoryDisableParams = {
  parentLevelComplete: boolean;
  categoryValue?: string | null;
  levelComplete?: boolean;
  /** cat2 disable 시 cat3 값 — 하위가 열려 있으면 상위도 잠그지 않음 */
  deeperCategoryValue?: string | null;
  optionsLength?: number;
};

/** null/undefined만 미선택. ''(-) 도 선택 완료 */
export const hasItemChangeCategoryValue = (v?: string | null) =>
  v !== null && v !== undefined;

/** 카테고리2 — cat1 미완료이고 cat2·cat3 모두 없을 때만 disable */
export const isItemChangeCategory2Disabled = ({
  parentLevelComplete,
  categoryValue,
  levelComplete,
  deeperCategoryValue,
  optionsLength,
}: CategoryDisableParams): boolean => {
  if (levelComplete) return false;
  if (hasItemChangeCategoryValue(categoryValue)) return false;
  if (hasItemChangeCategoryValue(deeperCategoryValue)) return false;
  if (!parentLevelComplete) return true;
  return (optionsLength ?? 0) === 0;
};

/** 카테고리3 — cat2 미완료이고 cat3 값이 없을 때만 disable */
export const isItemChangeCategory3Disabled = ({
  parentLevelComplete,
  categoryValue,
  levelComplete,
  optionsLength,
}: CategoryDisableParams): boolean => {
  if (levelComplete) return false;
  if (hasItemChangeCategoryValue(categoryValue)) return false;
  if (!parentLevelComplete) return true;
  return (optionsLength ?? 0) === 0;
};

/** cat1 확정 + 품명 검색 결과 있으면 선택 가능 (cat2·cat3 전부 필수 아님) */
export const isItemChangeMaterialSelectReady = ({
  category1LevelComplete,
  getMaterialSearchMaterial,
}: {
  category1LevelComplete: boolean;
  getMaterialSearchMaterial: unknown[] | undefined;
}): boolean =>
  category1LevelComplete && (getMaterialSearchMaterial?.length ?? 0) > 0;

/** 품명 — 이미 선택된 품목은 1건이어도 disable 하지 않음 */
export const isItemChangeProductSelectDisabled = ({
  category1,
  category2,
  category3,
  ctList2Length,
  ctList3Length,
  searchOptionsLength,
  materialId,
}: {
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
  ctList2Length: number;
  ctList3Length: number;
  searchOptionsLength: number;
  materialId?: string | number | null;
}): boolean => {
  if (materialId !== null && materialId !== undefined && materialId !== '') {
    return false;
  }
  if (!category1) return true;
  if (ctList2Length > 1 && !hasItemChangeCategoryValue(category2)) return true;
  if (ctList3Length > 1 && !hasItemChangeCategoryValue(category3)) return true;
  return searchOptionsLength === 0;
};

/** cat3 행 — cat3 선택지가 있거나 이미 값이 있을 때만 */
export const shouldShowItemChangeCategory3Row = ({
  category1LevelComplete,
  category2LevelComplete,
  category2NeedsSelection,
  category2,
  category3NeedsSelection,
  category3,
}: {
  category1LevelComplete: boolean;
  category2LevelComplete: boolean;
  category2NeedsSelection: boolean;
  category2?: string | null;
  category3NeedsSelection: boolean;
  category3?: string | null;
}): boolean => {
  if (!category1LevelComplete) return false;
  const cat2Ready =
    category2LevelComplete ||
    !category2NeedsSelection ||
    hasItemChangeCategoryValue(category2);
  if (!cat2Ready) return false;
  return category3NeedsSelection || hasItemChangeCategoryValue(category3);
};
