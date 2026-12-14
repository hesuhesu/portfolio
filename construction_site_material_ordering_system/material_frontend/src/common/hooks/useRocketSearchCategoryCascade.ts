/**
 * @file 로켓검색 카테고리 cascade (정규 키 기준 하위 조회)
 */
import { useMemo } from 'react';
import { useGetMaterialSearchCategory } from '../../hooks/material/useGetMaterialSearchCategory';
import { useGetMaterialSearchMaterial } from '../../hooks/material/useGetMaterialSearchMaterial';
import type { GetMaterialSearchCategoryApiForm } from '../../interface/material';
import type { MaterialSearchCategoryItem } from '../../interface/material';

type CategoryQueryHook = (
  data: GetMaterialSearchCategoryApiForm,
  directDepth?: 1 | 2 | 3 | null,
  mode?: 'item' | 'register',
) => { data?: MaterialSearchCategoryItem[] };

type MaterialQueryHook = (
  data: Parameters<typeof useGetMaterialSearchMaterial>[0],
  enabled?: boolean,
) => { data?: unknown[] };
import {
  buildRocketSearchNormOptions,
  isRocketSearchCategoryLevelComplete,
  isRocketSearchCategoryNeedsSelection,
  resolveRocketSearchCascadeParent,
} from '../utils/rocketSearchCategoryOptions';

export const ROCKET_SEARCH_DIRECT_TOKENS = {
  d1: '*-/*1',
  d2: '*-/*2',
  d3: '*-/*3',
} as const;

type InputMode = 'search' | 'direct';

export const useRocketSearchCategoryCascade = ({
  siteId,
  category1,
  category2,
  category3,
  keyword = '',
  debouncedKeyword = '',
  debouncedHasBackspace = false,
  mode = 'search',
  directDepth = null,
  hookMode = 'register',
  materialSearchEnabled = true,
  categoryQueryHook = useGetMaterialSearchCategory,
  materialQueryHook = useGetMaterialSearchMaterial,
}: {
  siteId: number | null;
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
  keyword?: string;
  debouncedKeyword?: string;
  debouncedHasBackspace?: boolean;
  mode?: InputMode;
  directDepth?: 1 | 2 | 3 | null;
  hookMode?: 'item' | 'register';
  materialSearchEnabled?: boolean;
  categoryQueryHook?: CategoryQueryHook;
  materialQueryHook?: MaterialQueryHook;
}) => {
  const searchKeyword = hookMode === 'register' ? debouncedKeyword : keyword;
  const searchFail =
    hookMode === 'register' && debouncedHasBackspace ? 'true' : 'false';

  const { data: categoryList1 } = categoryQueryHook(
    {
      siteId,
      keyword: searchKeyword,
      category1: null,
      category2: null,
      categoryIndex: '1',
      searchFail,
    },
    mode === 'direct' ? directDepth : null,
    hookMode,
  );

  const apiCategory1 = useMemo(
    () =>
      resolveRocketSearchCascadeParent(
        categoryList1 as MaterialSearchCategoryItem[] | undefined,
        category1,
      ),
    [categoryList1, category1],
  );

  /** 정규 키로 하위 cascade (원문 exact 매칭 시 선택지 축소됨) */
  const cascadeCategory1 = apiCategory1 || null;

  const isCategory1Complete = useMemo(
    () =>
      isRocketSearchCategoryLevelComplete(
        category1,
        categoryList1 as MaterialSearchCategoryItem[] | undefined,
        category1,
      ),
    [categoryList1, category1],
  );

  const { data: categoryList2 } = categoryQueryHook(
    {
      siteId,
      keyword: searchKeyword,
      category1: cascadeCategory1,
      category2: null,
      categoryIndex: '2',
      searchFail,
    },
    mode === 'direct' ? directDepth : null,
    hookMode,
  );

  const apiCategory2 = useMemo(
    () =>
      resolveRocketSearchCascadeParent(
        categoryList2 as MaterialSearchCategoryItem[] | undefined,
        category2,
      ),
    [categoryList2, category2],
  );

  const cascadeCategory2 = apiCategory2 || null;

  const isCategory2Complete = useMemo(
    () =>
      isRocketSearchCategoryLevelComplete(
        category2,
        categoryList2 as MaterialSearchCategoryItem[] | undefined,
        category2,
      ),
    [categoryList2, category2],
  );

  const { data: categoryList3 } = categoryQueryHook(
    {
      siteId,
      keyword: searchKeyword,
      category1: cascadeCategory1,
      category2: cascadeCategory2,
      categoryIndex: '3',
      searchFail,
    },
    null,
    hookMode,
  );

  const apiCategory3 = useMemo(
    () =>
      resolveRocketSearchCascadeParent(
        categoryList3 as MaterialSearchCategoryItem[] | undefined,
        category3,
      ),
    [categoryList3, category3],
  );

  const cascadeCategory3 = apiCategory3 || null;

  const isCategory3Complete = useMemo(
    () =>
      isRocketSearchCategoryLevelComplete(
        category3,
        categoryList3 as MaterialSearchCategoryItem[] | undefined,
        category3,
      ),
    [categoryList3, category3],
  );

  const { data: getMaterialSearchMaterial } = materialQueryHook(
    {
      siteId,
      keyword: searchKeyword,
      category1: cascadeCategory1,
      category2: cascadeCategory2,
      category3: cascadeCategory3,
      searchFail: 'false',
    },
    materialSearchEnabled,
  );

  const ctList1 = useMemo(
    () =>
      buildRocketSearchNormOptions(
        categoryList1 as MaterialSearchCategoryItem[] | undefined,
        1,
        mode,
        ROCKET_SEARCH_DIRECT_TOKENS,
      ),
    [categoryList1, mode],
  );
  const ctList2 = useMemo(
    () =>
      buildRocketSearchNormOptions(
        categoryList2 as MaterialSearchCategoryItem[] | undefined,
        2,
        mode,
        ROCKET_SEARCH_DIRECT_TOKENS,
      ),
    [categoryList2, mode],
  );
  const ctList3 = useMemo(
    () =>
      buildRocketSearchNormOptions(
        categoryList3 as MaterialSearchCategoryItem[] | undefined,
        3,
        mode,
        ROCKET_SEARCH_DIRECT_TOKENS,
      ),
    [categoryList3, mode],
  );

  /** item 모드: norm label + 빈값 허용 옵션 */
  const buildItemCategoryOptions = (
    list: MaterialSearchCategoryItem[] | undefined,
    allowEmpty: boolean,
  ) => {
    const normOpts = buildRocketSearchNormOptions(list, undefined, 'search');
    if (!allowEmpty) return normOpts;
    const mapped = normOpts.filter((o) => o.value !== '');
    const sorted = mapped.sort((a, b) =>
      String(a.label).localeCompare(String(b.label), 'ko', {
        numeric: true,
        sensitivity: 'base',
      }),
    );
    const hasEmpty = list?.some((i) => !i.category);
    return hasEmpty ? [{ value: '', label: '-' }, ...sorted] : sorted;
  };

  const itemCtList1 = useMemo(
    () =>
      buildItemCategoryOptions(
        categoryList1 as MaterialSearchCategoryItem[] | undefined,
        false,
      ),
    [categoryList1],
  );
  const itemCtList2 = useMemo(
    () =>
      buildItemCategoryOptions(
        categoryList2 as MaterialSearchCategoryItem[] | undefined,
        true,
      ),
    [categoryList2],
  );
  const itemCtList3 = useMemo(
    () =>
      buildItemCategoryOptions(
        categoryList3 as MaterialSearchCategoryItem[] | undefined,
        true,
      ),
    [categoryList3],
  );

  const category2NeedsSelection = useMemo(
    () => isRocketSearchCategoryNeedsSelection(ctList2, hookMode === 'item'),
    [ctList2, hookMode],
  );
  const category3NeedsSelection = useMemo(
    () => isRocketSearchCategoryNeedsSelection(ctList3, hookMode === 'item'),
    [ctList3, hookMode],
  );

  return {
    categoryList1,
    categoryList2,
    categoryList3,
    apiCategory1,
    apiCategory2,
    apiCategory3,
    isCategory1Complete,
    isCategory2Complete,
    isCategory3Complete,
    category1LevelComplete: isCategory1Complete,
    category2LevelComplete: isCategory2Complete,
    category3LevelComplete: isCategory3Complete,
    category2NeedsSelection,
    category3NeedsSelection,
    getMaterialSearchMaterial,
    ctList1,
    ctList2,
    ctList3,
    itemCtList1,
    itemCtList2,
    itemCtList3,
  };
};
