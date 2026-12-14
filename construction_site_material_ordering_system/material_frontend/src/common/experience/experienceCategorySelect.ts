import { parsingCategoryList } from '../utils/parsingCategoryList';
import { buildRocketSearchNormOptions } from '../utils/rocketSearchCategoryOptions';
import type { MaterialSearchCategoryItem } from '../../interface/material';
import {
  getMaterialById,
  listExperienceMaterialsForSearch,
} from '../../page/desktop/experience-material-register/_local/materialRegisterExperienceStore';

const norm = (x: string | null | undefined) =>
  x == null || x === 'null' ? '' : String(x).trim();

/** 품목변경·로켓검색 — `{}` 파싱 후 공백 정규화하여 비교 */
export const normalizeExperienceCategoryForMatch = (
  value?: string | null,
): string => parsingCategoryList(norm(value)).replace(/\s+/g, ' ').trim();

export const experienceCategoriesEqual = (
  a?: string | null,
  b?: string | null,
): boolean => {
  const na = norm(a);
  const nb = norm(b);
  if (na === nb) return true;
  const pa = normalizeExperienceCategoryForMatch(a);
  const pb = normalizeExperienceCategoryForMatch(b);
  return Boolean(pa && pa === pb);
};

/** 셀렉트 표시 라벨 — 운영 API 목록과 동일하게 `{}` 첫 항목 파싱 */
export const experienceCategoryDisplayLabel = (raw?: string | null): string => {
  const n = norm(raw);
  if (!n) return '-';
  const parsed = parsingCategoryList(n);
  return parsed || n;
};

export type ExperienceCategorySelectOption = {
  value: string;
  label: string;
  isCustomInput?: boolean;
};

/** 자재 DATA 카테고리 목록 → CustomSelectUc options (value=원문, label=파싱) */
export const buildExperienceCategorySelectOptions = (
  list: { category: string | null }[] | undefined,
  {
    allowEmpty = false,
    directOption,
  }: {
    allowEmpty?: boolean;
    directOption?: ExperienceCategorySelectOption;
  } = {},
): ExperienceCategorySelectOption[] => {
  if (!list) return directOption ? [directOption] : [];

  const mapped = list
    .filter((item) =>
      allowEmpty ? true : item.category !== '' && item.category !== null,
    )
    .map((item) => {
      const value = item.category ?? '';
      return {
        value,
        label:
          value === ''
            ? '-'
            : experienceCategoryDisplayLabel(value),
      };
    });

  if (allowEmpty) {
    const hasEmpty = mapped.some((v) => v.value === '');
    const cleaned = mapped
      .filter((v) => v.value !== '')
      .sort((a, b) =>
        a.label.localeCompare(b.label, 'ko', {
          numeric: true,
          sensitivity: 'base',
        }),
      );
    const base = hasEmpty
      ? [{ value: '', label: '-' }, ...cleaned]
      : cleaned;
    return directOption ? [...base, directOption] : base;
  }

  const base = mapped;
  return directOption ? [...base, directOption] : base;
};

/** 파싱·시드·LS에 남은 표시값 → 자재 DATA에 저장된 카테고리 원문 */
export const resolveExperienceCategoryToCatalogRaw = (
  siteId: number | null | undefined,
  depth: 1 | 2 | 3,
  value: string | null | undefined,
  category1?: string | null,
  category2?: string | null,
): string => {
  const v = norm(value);
  if (!v) return '';

  const mats = listExperienceMaterialsForSearch(siteId);
  const n1 =
    depth === 1
      ? v
      : resolveExperienceCategoryToCatalogRaw(siteId, 1, category1);
  const n2 =
    depth <= 2
      ? depth === 2
        ? v
        : ''
      : resolveExperienceCategoryToCatalogRaw(siteId, 2, category2, category1);

  const raws = new Set<string>();
  for (const m of mats) {
    if (depth >= 2 && !experienceCategoriesEqual(m.category1, n1)) continue;
    if (depth >= 3 && !experienceCategoriesEqual(m.category2, n2)) continue;
    const raw = norm(
      depth === 1 ? m.category1 : depth === 2 ? m.category2 : m.category3,
    );
    if (raw && experienceCategoriesEqual(raw, v)) raws.add(raw);
  }

  if (raws.has(v)) return v;
  const first = [...raws][0];
  return first ?? v;
};

/** 상세·품목변경 폼 — 셀렉트/품목 검색용 카테고리 원문 (materialId 우선) */
export const resolveExperienceDetailCategoriesForForm = (
  siteId: number | null | undefined,
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
  materialId?: number | null,
) => {
  const mat =
    materialId != null && Number(materialId) > 0
      ? getMaterialById(Number(materialId))
      : null;
  if (mat) {
    return {
      category1: norm(mat.category1),
      category2: norm(mat.category2),
      category3: norm(mat.category3),
    };
  }
  const category1 = resolveExperienceCategoryToCatalogRaw(siteId, 1, c1);
  const category2 = resolveExperienceCategoryToCatalogRaw(
    siteId,
    2,
    c2,
    category1 || c1,
  );
  const category3 = resolveExperienceCategoryToCatalogRaw(
    siteId,
    3,
    c3,
    category1 || c1,
    category2 || c2,
  );
  return { category1, category2, category3 };
};

/** 로켓검색 register 모드 — 카테고리 표시값 select 옵션 */
export const buildExperienceRocketSearchCategoryOptions = (
  list: MaterialSearchCategoryItem[] | undefined,
  depth?: number,
  mode: 'search' | 'direct' = 'search',
  directTokens?: { d1: string; d2: string; d3: string },
): ExperienceCategorySelectOption[] => {
  const base = buildRocketSearchNormOptions(list, depth, mode, directTokens);
  return base.map((o) => ({
    value: o.value,
    label: o.label,
    isCustomInput: o.label === '✍ 직접 입력',
  }));
};
