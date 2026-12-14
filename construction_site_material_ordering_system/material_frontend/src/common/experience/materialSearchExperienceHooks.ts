/**
 * 체험 모드 전용: 운영 useGetMaterialSearchCategory / useGetMaterialSearchMaterial 과
 * 동일한 파라미터·enabled 규칙에 맞추되, API 대신 자재등록(LS) 데이터를 사용합니다.
 * 카테고리는 정규(파싱) 표시값만 반환 — 원문 variant 없음.
 */
import { useQuery } from '@tanstack/react-query';
import { listExperienceMaterialsForSearch } from '../../page/desktop/experience-material-register/_local/materialRegisterExperienceStore';
import type { GetMaterialSearchCategoryApiForm } from '../../interface/material';
import type { MaterialSearchCategoryItem } from '../../interface/material';
import type { GetMaterialSearchMaterialApiForm } from '../../interface/material';
import type { GetMaterialSearchMaterialForm } from '../../interface/material';
import { parsingCategoryList } from '../utils/parsingCategoryList';
import { experienceCategoriesEqual } from './experienceCategorySelect';

const expApiOk = <T>(result: T) => ({
  data: { code: '0000', message: '', result },
  status: 200 as const,
});

const norm = (x: string | null | undefined) =>
  x == null || x === 'null' ? '' : String(x).trim();

const selCat = (v: string | null | undefined) => {
  const t = norm(v);
  if (t === '-' || t === '—' || t === '–') return '';
  return t;
};

const textMatches = (text: string, kw: string) => {
  if (!kw) return true;
  if (!text) return false;
  return text.toLocaleLowerCase('und').includes(kw.toLocaleLowerCase('und'));
};

type MatSearchRow = {
  materialId?: number;
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
  productName?: string | null;
  spec?: string | null;
  specDetail1?: string | null;
  specDetail2?: string | null;
  specDetail3?: string | null;
  size?: string | null;
};

const rowMatchesCategorySearchKeyword = (m: MatSearchRow, keyword: string) => {
  const kw = (keyword ?? '').trim();
  if (!kw) return true;
  return [
    m.category1,
    m.category2,
    m.category3,
    m.productName,
    m.spec,
    m.specDetail1,
    m.specDetail2,
    m.specDetail3,
    m.size,
  ].some((f) => textMatches(norm(f), kw));
};

const materialsScoped = (siteId: number | null | undefined) =>
  listExperienceMaterialsForSearch(siteId ?? null);

const toDisplayCat = (raw: string) => {
  const r = norm(raw);
  if (!r) return '';
  return parsingCategoryList(r) || r;
};

const catsEqual = (a: string, b: string) => experienceCategoriesEqual(a, b);

const uniqueDisplayItems = (
  values: string[],
): MaterialSearchCategoryItem[] => {
  const seen = new Set<string>();
  const out: MaterialSearchCategoryItem[] = [];
  for (const raw of values) {
    const display = toDisplayCat(raw);
    if (!display || seen.has(display)) continue;
    seen.add(display);
    out.push({ category: display });
  }
  return out;
};

const catListFromStore = (
  idx: string,
  siteId: number | null | undefined,
  c1: string | null,
  c2: string | null,
  keyword: string,
): MaterialSearchCategoryItem[] => {
  const mats = materialsScoped(siteId);
  const kw = (keyword ?? '').trim();

  if (idx === '1') {
    const items = uniqueDisplayItems(
      mats
        .filter((m) => rowMatchesCategorySearchKeyword(m, kw))
        .map((m) => norm(m.category1)),
    );
    return items.sort((a, b) =>
      a.category.localeCompare(b.category, 'ko', {
        numeric: true,
        sensitivity: 'base',
      }),
    );
  }

  if (idx === '2') {
    const n1 = selCat(c1);
    if (!n1) return [];
    const raws: string[] = [];
    let hasEmpty = false;
    for (const m of mats) {
      if (!catsEqual(m.category1 ?? '', n1)) continue;
      if (!rowMatchesCategorySearchKeyword(m, kw)) continue;
      const c2v = norm(m.category2);
      if (!c2v) hasEmpty = true;
      else raws.push(c2v);
    }
    const items = uniqueDisplayItems(raws).sort((a, b) =>
      a.category.localeCompare(b.category, 'ko', {
        numeric: true,
        sensitivity: 'base',
      }),
    );
    if (items.length === 0 && !hasEmpty) {
      return [{ category: '' }];
    }
    return hasEmpty ? [{ category: '' }, ...items] : items;
  }

  if (idx === '3') {
    const n1 = selCat(c1);
    const n2 = selCat(c2);
    if (!n1) return [];
    const raws: string[] = [];
    let hasEmpty = false;
    for (const m of mats) {
      if (!catsEqual(m.category1 ?? '', n1)) continue;
      if (!catsEqual(m.category2 ?? '', n2)) continue;
      if (!rowMatchesCategorySearchKeyword(m, kw)) continue;
      const c3v = norm(m.category3);
      if (!c3v) hasEmpty = true;
      else raws.push(c3v);
    }
    const items = uniqueDisplayItems(raws).sort((a, b) =>
      a.category.localeCompare(b.category, 'ko', {
        numeric: true,
        sensitivity: 'base',
      }),
    );
    if (items.length === 0 && !hasEmpty) {
      return [{ category: '' }];
    }
    return hasEmpty ? [{ category: '' }, ...items] : items;
  }

  return [];
};

const matListFromStore = (
  siteId: number | null | undefined,
  c1: string | null,
  c2: string | null,
  c3: string | null,
  keyword: string,
): GetMaterialSearchMaterialForm[] => {
  const n1 = selCat(c1);
  if (!n1) return [];
  const n2 = selCat(c2);
  const n3 = selCat(c3);

  const mats = materialsScoped(siteId).filter((m) => {
    if (!catsEqual(m.category1 ?? '', n1)) return false;
    if (!catsEqual(m.category2 ?? '', n2)) return false;
    if (!catsEqual(m.category3 ?? '', n3)) return false;
    return true;
  });

  const kw = (keyword ?? '').trim();
  const mapped = mats.map((m) => ({
    materialId: m.materialId,
    typeName: m.typeName ?? '',
    supplyName: m.supplyName ?? '',
    productName: parsingCategoryList(m.productName ?? ''),
    category1: norm(m.category1),
    category2: norm(m.category2),
    category3: norm(m.category3),
    spec: m.spec ?? '',
    specDetail1: m.specDetail1 ?? '',
    specDetail2: m.specDetail2 ?? '',
    specDetail3: m.specDetail3 ?? '',
    size: m.size ?? '',
    unit: m.unit ?? '',
    unitPrice: m.unitPrice ?? 0,
    vendors: m.vendors ?? '',
  }));

  if (!kw) return mapped;
  return mapped.filter(
    (m) =>
      textMatches(m.productName, kw) ||
      textMatches(m.category1, kw) ||
      textMatches(m.category2, kw) ||
      textMatches(m.category3, kw),
  );
};

export const useExperienceGetMaterialSearchCategory = (
  data: GetMaterialSearchCategoryApiForm,
  directDepth?: 1 | 2 | 3 | null,
  mode?: 'item' | 'register',
) => {
  const isEnabled = (() => {
    if (!data?.siteId) return false;
    if (!data?.keyword && mode === 'register') return false;
    const idx = Number(data?.categoryIndex);
    if (idx >= 2 && data?.category1 === null) return false;
    if (idx >= 3 && data?.category2 === null) return false;
    if (directDepth && idx >= directDepth) return false;
    return true;
  })();

  return useQuery({
    queryKey: ['expGetMaterialSearchCategory', data],
    queryFn: async () =>
      expApiOk(
        catListFromStore(
          String(data.categoryIndex),
          data.siteId,
          data.category1,
          data.category2,
          data.keyword ?? '',
        ),
      ),
    enabled: isEnabled,
    select: (res) => res?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};

export const useExperienceGetMaterialSearchMaterial = (
  data: GetMaterialSearchMaterialApiForm,
  enabled = true,
) =>
  useQuery({
    queryKey: ['expGetMaterialSearchMaterial', data],
    queryFn: async () =>
      expApiOk(
        matListFromStore(
          data.siteId,
          data.category1,
          data.category2,
          data.category3,
          data.keyword ?? '',
        ),
      ),
    enabled: Boolean(enabled && data?.siteId && data?.category1),
    select: (res) => res?.data?.result ?? [],
    meta: { showSpinner: false },
  });
