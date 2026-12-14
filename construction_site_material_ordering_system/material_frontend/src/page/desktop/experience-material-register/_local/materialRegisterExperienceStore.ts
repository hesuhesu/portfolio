import type {
  GetMaterialForm,
  GetMaterialLatestUpdateListForm,
} from '../../../../interface/material';
import { isExperiencePendingRequestStatus } from '../../../../common/experience/experienceRequestAlign';
import { parseExperienceMoney } from '../../../../common/experience/experienceRequestAmount';
import { parsingCategoryList } from '../../../../common/utils/parsingCategoryList';
import { EXPERIENCE_DEMO_SITE_ID } from '../../experience-worksite-management/_local/worksiteLocalStore';
import seedRows from './experienceMaterialSeedData.json';
import { EXPERIENCE_MATERIAL_SEED_MAX_ID } from './experienceDemoMaterialIds';

const KEY = 'cmos_exp_material_register_v1';
const MATERIAL_REQUEST_KEY = 'cmos_exp_material_request_v1';
const PURCHASE_REQUEST_KEY = 'cmos_exp_purchase_v1';

type MatRow = GetMaterialForm & { siteId?: number };

type MaterialSeedRow = Omit<
  MatRow,
  'totalCount' | 'siteId' | 'updater' | 'updatedAt'
>;

type State = {
  materials: MatRow[];
  updates: GetMaterialLatestUpdateListForm[];
};

const empty = (): State => ({ materials: [], updates: [] });

const read = (): State => {
  try {
    const r = localStorage.getItem(KEY);
    if (!r) return empty();
    const p = JSON.parse(r) as State;
    return { materials: p.materials ?? [], updates: p.updates ?? [] };
  } catch {
    return empty();
  }
};

const write = (s: State) => localStorage.setItem(KEY, JSON.stringify(s));

const now = () => new Date().toISOString();

const safeJson = <T,>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

/**
 * 체험 자재 DATA의 `totalQty`는 "누적 지급 수량"으로 취급.
 * - 자재요청: status=지급완료 인 행의 usedQuantity 합
 * - 구매요청: status=지급완료 인 행의 quantity 합
 */
const computeExperienceIssuedQtyForMaterialId = (materialId: number): number => {
  if (!materialId) return 0;

  const mr = safeJson<{ rows?: any[] }>(
    localStorage.getItem(MATERIAL_REQUEST_KEY),
    {},
  );
  const pr = safeJson<{ rows?: any[] }>(
    localStorage.getItem(PURCHASE_REQUEST_KEY),
    {},
  );

  let sum = 0;
  for (const r of mr.rows ?? []) {
    if (String(r?.status ?? '').trim() !== '지급완료') continue;
    if (Number(r?.materialId ?? 0) !== materialId) continue;
    sum += Number(r?.usedQuantity ?? 0);
  }
  for (const r of pr.rows ?? []) {
    if (String(r?.status ?? '').trim() !== '지급완료') continue;
    if (Number(r?.materialId ?? 0) !== materialId) continue;
    sum += Number(r?.quantity ?? 0);
  }

  return sum;
};

/**
 * 지급/구매요청 목록의 totalQty — 운영 MaterialRequest/Purchase.xml 과 동일:
 * 지급완료 합 + 요청중(status=1) 합
 * → initialQty 초과 시 목록 수량 빨간색(과지급 의심)
 */
export const computeExperienceRequestListTotalQtyForMaterialId = (
  materialId: number,
): number => {
  if (!materialId) return 0;

  const mr = safeJson<{ rows?: any[] }>(
    localStorage.getItem(MATERIAL_REQUEST_KEY),
    {},
  );
  const pr = safeJson<{ rows?: any[] }>(
    localStorage.getItem(PURCHASE_REQUEST_KEY),
    {},
  );

  let sum = computeExperienceIssuedQtyForMaterialId(materialId);
  for (const r of mr.rows ?? []) {
    if (!isExperiencePendingRequestStatus(r?.status)) continue;
    if (Number(r?.materialId ?? 0) !== materialId) continue;
    sum += Number(r?.quantity ?? 0);
  }
  for (const r of pr.rows ?? []) {
    if (!isExperiencePendingRequestStatus(r?.status)) continue;
    if (Number(r?.materialId ?? 0) !== materialId) continue;
    sum += Number(r?.quantity ?? 0);
  }
  return sum;
};

const syncIssuedQtyForMaterials = (materials: MatRow[]) => {
  if (!materials.length) return;
  const s = read();
  let changed = false;
  for (const m of materials) {
    const id = Number(m.materialId);
    if (!id) continue;
    const issued = computeExperienceIssuedQtyForMaterialId(id);
    const i = s.materials.findIndex((x) => Number(x.materialId) === id);
    if (i < 0) continue;
    if (Number(s.materials[i].totalQty ?? 0) === issued) continue;
    s.materials[i] = {
      ...s.materials[i],
      totalQty: issued,
      updatedAt: now(),
      updater: '체험 사용자',
    };
    changed = true;
  }
  if (changed) write(s);
};

const buildMaterialsFromDbSeed = (): MatRow[] => {
  const sid = EXPERIENCE_DEMO_SITE_ID;
  const rows = seedRows as MaterialSeedRow[];
  const totalCount = rows.length;
  const t = now();
  return rows.map((row) => ({
    ...row,
    totalCount,
    siteId: sid,
    updater: '체험 사용자',
    updatedAt: t,
  }));
};

/** 랜딩「체험하기」 등 — 자재 DATA를 DB 1465~1798 기준으로 다시 채움 */
export const forceReseedMaterialRegisterExperienceDemo = () => {
  const materials = buildMaterialsFromDbSeed();
  write({
    materials,
    updates: [
      { status: 2, updaterName: '체험 사용자', updatedAt: now() },
      { status: 1, updaterName: '체험 관리자', updatedAt: now() },
    ],
  });
};

export const seedMaterialRegisterExperienceIfEmpty = () => {
  const s = read();
  if (s.materials.length > 0) return;
  forceReseedMaterialRegisterExperienceDemo();
};

const nextExperienceMaterialId = (materials: MatRow[]) => {
  const max = materials.reduce((m, r) => Math.max(m, r.materialId), 0);
  return Math.max(max, EXPERIENCE_MATERIAL_SEED_MAX_ID) + 1;
};

export const apiOk = <T>(result: T) => ({
  data: { code: '0000', message: '', result },
  status: 200 as const,
});

export const getMaterialRegisterLatestUpdates = () => {
  seedMaterialRegisterExperienceIfEmpty();
  return read().updates.slice(0, 2);
};

export const getMaterialRegisterPage = (
  siteIds: number[],
  pageNo: number,
  limit: number,
) => {
  seedMaterialRegisterExperienceIfEmpty();
  const sid = siteIds[0];
  const all = read().materials.filter(
    (m) => !sid || Number(m.siteId) === Number(sid),
  );
  const start = (pageNo - 1) * limit;
  const baseSlice = all.slice(start, start + limit);
  syncIssuedQtyForMaterials(baseSlice);
  const slice = baseSlice.map((m) => ({
    ...m,
    totalCount: all.length,
  }));
  return slice;
};

/**
 * 운영 `Material.xml#getTotalMaterialDataPrice` 와 동일:
 * 현장 자재 DATA의 SUM(initial_qty × unit_price) — 지급수량(totalQty)과 무관.
 */
export const computeExperienceMaterialCatalogTotalPrice = (
  siteId?: number | null,
): number => {
  seedMaterialRegisterExperienceIfEmpty();
  const sid =
    siteId == null || siteId === undefined || Number(siteId) === 0
      ? null
      : Number(siteId);
  let sum = 0;
  for (const m of read().materials) {
    if (sid != null && Number(m.siteId) !== sid) continue;
    const init = Number(m.initialQty ?? 0);
    if (!init) continue;
    sum += init * parseExperienceMoney(m.unitPrice);
  }
  return sum;
};

export const getMaterialById = (materialId: number | null) => {
  const id = Number(materialId);
  if (!id) return null;
  seedMaterialRegisterExperienceIfEmpty();
  const mat = read().materials.find((m) => Number(m.materialId) === id) ?? null;
  if (mat) syncIssuedQtyForMaterials([mat]);
  return read().materials.find((m) => Number(m.materialId) === id) ?? null;
};

/** 자재 DATA initialQty — materialId 타입(문자/숫자) 불일치 방지 */
export const getMaterialInitialQtyById = (materialId: number | null | undefined): number => {
  const mat = getMaterialById(materialId ?? null);
  return Number(mat?.initialQty ?? 0);
};

/** 체험 자재 검색(카테고리/품목) — siteId 0·null 이면 전체 현장 자재 */
export const listExperienceMaterialsForSearch = (
  siteId: number | null | undefined,
): MatRow[] => {
  seedMaterialRegisterExperienceIfEmpty();
  const all = read().materials;
  if (siteId == null || siteId === undefined || Number(siteId) === 0)
    return all;
  const scoped = all.filter((m) => Number(m.siteId) === Number(siteId));
  syncIssuedQtyForMaterials(scoped);
  return scoped;
};

const joinCategoriesToPipe = (
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
  parseBraceSynonyms = false,
) =>
  [c1, c2, c3]
    .map((x) => {
      if (x == null) return '';
      const s = String(x);
      return (parseBraceSynonyms ? parsingCategoryList(s) : s).trim();
    })
    .filter((x) => x.length > 0)
    .join('|');

/** 자재등록 — 카테고리 원문 그대로 `|` 연결 */
export const buildProductPipeFromCategories = (
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
) => joinCategoriesToPipe(c1, c2, c3, false);

/** 업로드 upsert·중복 — site + 정규(파싱) cat1~3 */
export const buildCategoryNormKey = (
  siteId: number,
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
) => {
  const n = (s?: string | null) => parsingCategoryList((s ?? '').trim());
  return `${siteId}\0${n(c1)}\0${n(c2)}\0${n(c3)}`;
};

/** @deprecated 원문 hash 키 — 정규 키 사용 권장 */
export const buildCategoryRawKey = (
  siteId: number,
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
) => {
  const t = (s?: string | null) => (s ?? '').trim();
  return `${siteId}\0${t(c1)}\0${t(c2)}\0${t(c3)}`;
};

/** 지급/구매요청 — `{품목, 유사어}` 파싱 후 `|` 연결 */
export const buildParsedProductPipeFromCategories = (
  c1?: string | null,
  c2?: string | null,
  c3?: string | null,
) => joinCategoriesToPipe(c1, c2, c3, true);

/** 지급/구매요청 상세·목록 카테고리 표시용 */
export const parseExperienceRequestCategory = (value?: string | null): string =>
  parsingCategoryList(value ?? '');

export const getClassificationFromMaterialCatalogMat = (mat: MatRow) => {
  const tn = mat.typeName ?? '';
  const materialTypeId =
    tn === '신규'
      ? 3
      : tn === '주자재'
        ? 1
        : tn === '소모자재 및 기타' ||
            tn === '소모자재, 기타' ||
            tn === '소모품'
          ? 2
          : 1;
  const supplyTypeId = (mat.supplyName ?? '') === '지급' ? 1 : 2;
  return {
    materialTypeId,
    supplyTypeId,
    typeName: mat.typeName,
    supplyName: mat.supplyName,
  };
};

/** 자재 DATA(체험 LS) 기준으로 요청 상세 열기 전 신규/미지급 게이트에 사용 */
export const resolveExperienceRequestGatingIds = (
  materialId: number | null | undefined,
  fallback: { materialTypeId: number; supplyTypeId: number },
) => {
  const mat =
    materialId != null && materialId > 0 ? getMaterialById(materialId) : null;
  if (!mat) return fallback;
  const { materialTypeId, supplyTypeId } =
    getClassificationFromMaterialCatalogMat(mat);
  return { materialTypeId, supplyTypeId };
};

export const patchMaterialRow = (
  materialId: number,
  patch: Partial<MatRow>,
) => {
  const s = read();
  const i = s.materials.findIndex((m) => m.materialId === materialId);
  if (i < 0) return false;
  s.materials[i] = {
    ...s.materials[i],
    ...patch,
    updatedAt: now(),
    updater: patch.updater ?? '체험 사용자',
  };
  write(s);
  return true;
};

/**
 * 운영 MaterialRequestService.requestMaterialList 에서 materialId 가 없을 때
 * materialMapper.insertNewMaterialData 와 동일 역할 — 자재등록(체험 LS)에 신규 품목 추가 후 materialId 반환
 */
/** 체험하기 자재등록 엑셀 업로드 — 신규 등록 또는 카테고리 일치 품목 정보 수정 */
export const upsertExperienceMaterialsFromExcelUpload = (
  siteId: number,
  rows: Array<{
    typeName: string;
    supplyName: string;
    category1: string;
    category2: string;
    category3: string;
    productName: string;
    spec: string;
    specDetail1: string;
    specDetail2: string;
    specDetail3: string;
    size: string;
    unit: string;
    initialQty: number;
    totalQty: number;
    unitPrice: number;
    vendors: string;
    isUpdate?: boolean;
  }>,
) => {
  if (!rows.length) return;
  seedMaterialRegisterExperienceIfEmpty();
  const s = read();
  let nextMaterialId = nextExperienceMaterialId(s.materials);
  const t = now();

  // 정규 키 → index (행마다 O(n) findIndex 반복 방지 — 시드 ~300건에서 업로드 멈춤 완화)
  const indexByNormKey = new Map<string, number>();
  for (let i = 0; i < s.materials.length; i++) {
    const m = s.materials[i];
    if (Number(m.siteId ?? siteId) !== siteId) continue;
    indexByNormKey.set(
      buildCategoryNormKey(siteId, m.category1, m.category2, m.category3),
      i,
    );
  }

  for (const r of rows) {
    const normKey = buildCategoryNormKey(
      siteId,
      r.category1,
      r.category2,
      r.category3,
    );
    const existingIndex = indexByNormKey.get(normKey);

    if (existingIndex != null) {
      const prev = s.materials[existingIndex];
      // 정규 일치 → 업로드 원문·데이터로 갱신
      s.materials[existingIndex] = {
        ...prev,
        typeName: r.typeName,
        supplyName: r.supplyName,
        category1: r.category1,
        category2: r.category2,
        category3: r.category3,
        productName: r.productName,
        spec: r.spec,
        specDetail1: r.specDetail1,
        specDetail2: r.specDetail2,
        specDetail3: r.specDetail3,
        size: r.size,
        unit: r.unit,
        initialQty: r.initialQty,
        unitPrice: r.unitPrice,
        vendors: r.vendors,
        updater: '체험 사용자',
        updatedAt: t,
      };
      continue;
    }

    const row: MatRow = {
      totalCount: 0,
      materialId: nextMaterialId++,
      typeName: r.typeName,
      supplyName: r.supplyName,
      category1: r.category1,
      category2: r.category2,
      category3: r.category3,
      productName: r.productName,
      spec: r.spec,
      specDetail1: r.specDetail1,
      specDetail2: r.specDetail2,
      specDetail3: r.specDetail3,
      size: r.size,
      unit: r.unit,
      initialQty: r.initialQty,
      totalQty: r.totalQty,
      unitPrice: r.unitPrice,
      vendors: r.vendors,
      updater: '체험 사용자',
      updatedAt: t,
      siteId,
    };
    indexByNormKey.set(normKey, s.materials.length);
    s.materials.push(row);
  }

  s.updates = [
    { status: 1, updaterName: '체험 사용자', updatedAt: t },
    ...(s.updates ?? []).slice(0, 19),
  ];
  write(s);
};

export const insertNewMaterialFromExperienceRequest = (params: {
  siteId: number;
  category1: string;
  category2: string;
  category3: string;
  productName: string;
  unit: string;
}): number => {
  seedMaterialRegisterExperienceIfEmpty();
  const s = read();
  const nextMaterialId = nextExperienceMaterialId(s.materials);
  const row: MatRow = {
    totalCount: s.materials.length + 1,
    materialId: nextMaterialId,
    typeName: '신규',
    supplyName: '미지정',
    category1: params.category1,
    category2: params.category2,
    category3: params.category3,
    productName: parsingCategoryList(params.productName),
    spec: '',
    specDetail1: '',
    specDetail2: '',
    specDetail3: '',
    size: '',
    unit: params.unit,
    initialQty: 0,
    totalQty: 0,
    unitPrice: 0,
    vendors: '',
    updater: '체험 사용자',
    updatedAt: now(),
    siteId: params.siteId,
  };
  s.materials.push(row);
  s.updates = [
    { status: 1, updaterName: '체험 사용자', updatedAt: now() },
    ...(s.updates ?? []).slice(0, 19),
  ];
  write(s);
  return nextMaterialId;
};
