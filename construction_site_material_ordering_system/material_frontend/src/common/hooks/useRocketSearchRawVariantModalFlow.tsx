/**
 * @file 로켓검색 — 카테고리 select 시 cascade 리셋만 (원문 모달/확정 없음)
 */
import { useCallback, useState } from 'react';
import type { UseFormSetValue } from 'react-hook-form';
import type { MaterialSearchCategoryItem } from '../../interface/material';
import { isRocketSearchDirectToken } from '../utils/rocketSearchCategoryOptions';

type CategoryLevel = 1 | 2 | 3;

type Params = {
  mode: 'search' | 'direct';
  flowContext?: 'register' | 'itemChange';
  categoryList1?: MaterialSearchCategoryItem[];
  categoryList2?: MaterialSearchCategoryItem[];
  categoryList3?: MaterialSearchCategoryItem[];
  category1: string | null | undefined;
  category2: string | null | undefined;
  category3: string | null | undefined;
  setValue: UseFormSetValue<any>;
  handleModal: (props: any) => void;
  resetModal: (depth: number) => void;
  modalDepth?: number;
};

const resetItemChangeCascadeFields = (
  level: CategoryLevel,
  setValue: UseFormSetValue<any>,
) => {
  if (level <= 1) {
    setValue('category2', '');
    setValue('category3', '');
  } else if (level === 2) {
    setValue('category3', '');
  }
  setValue('materialId', null);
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

/** select 선택 → 하위 cascade만 초기화 (원문 자동확정/모달 없음) */
export const useRocketSearchRawVariantModalFlow = ({
  flowContext = 'register',
  setValue,
}: Params) => {
  const [isRawVariantModalOpen] = useState(false);

  const createCategorySelectHandler = useCallback(
    (level: CategoryLevel) =>
      (normValue: string, _previousNorm?: string | null) => {
        if (isRocketSearchDirectToken(normValue)) return;

        // 동일 값 재선택 포함 — 하위·품목 초기화
        if (flowContext === 'itemChange') {
          resetItemChangeCascadeFields(level, setValue);
        } else {
          if (level <= 1) {
            setValue('category2', '');
            setValue('category3', '');
          } else if (level === 2) {
            setValue('category3', '');
          }
          setValue('materialId', null);
          setValue('pickedMaterialId', null);
        }
      },
    [flowContext, setValue],
  );

  const noopPicker = useCallback(() => {}, []);

  return {
    openRawVariantModal: noopPicker,
    openCategory1RawPicker: noopPicker,
    openCategory2RawPicker: noopPicker,
    openCategory3RawPicker: noopPicker,
    onCategory1Select: createCategorySelectHandler(1),
    onCategory2Select: createCategorySelectHandler(2),
    onCategory3Select: createCategorySelectHandler(3),
    isRawVariantModalOpen,
  };
};
