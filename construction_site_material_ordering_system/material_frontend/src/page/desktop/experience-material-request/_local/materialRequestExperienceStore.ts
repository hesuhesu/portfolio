import type {
  GetMaterialRequestDetailIdForm,
  GetMaterialRequestFormRes,
  GetMaterialRequestHistoryIdForm,
  PostMaterialRequestListApiForm,
} from '../../../../interface/material';
import {
  isExperienceNewProductType,
  materialRequestLineTotal,
} from '../../../../common/experience/experienceRequestAmount';
import { parsingCategoryList } from '../../../../common/utils/parsingCategoryList';
import { recomputeExperienceLastHistoryDates } from '../../../../common/experience/experienceMaterialRequestLastHistory';
import {
  EXPERIENCE_DEMO_USER_UID,
  experienceRequesterUidForName,
  AUTO_REJECT_COMMENT,
  UNPAID_SUPPLY_TYPE_ID,
  isExperiencePendingRequestStatus,
  shouldAutoRejectExperienceUnpaidExistingMaterial,
} from '../../../../common/experience/experienceRequestAlign';
import { addExperienceNotification } from '../../../../common/experience/experienceNotificationStore';
import {
  applyExperienceSeedListSortTimestamps,
  sortExperienceRequestListItems,
} from '../../../../common/experience/experienceRequestListSort';
import { resolveExperienceDetailCategoriesForForm } from '../../../../common/experience/experienceCategorySelect';
import {
  buildParsedProductPipeFromCategories,
  computeExperienceRequestListTotalQtyForMaterialId,
  getClassificationFromMaterialCatalogMat,
  getMaterialById,
  parseExperienceRequestCategory,
  insertNewMaterialFromExperienceRequest,
  seedMaterialRegisterExperienceIfEmpty,
} from '../../experience-material-register/_local/materialRegisterExperienceStore';
import { EXPERIENCE_DEMO_SITE_ID } from '../../experience-worksite-management/_local/worksiteLocalStore';
import seed from './experienceMaterialRequestSeed.json';

const KEY = 'cmos_exp_material_request_v1';

type DetailExtra = GetMaterialRequestDetailIdForm & {
  id: number;
  productName?: string;
  requesterUid?: number | null;
  typeName?: string;
  supplyName?: string;
  unitPrice?: string;
};

export type MaterialRequestExperienceRow = GetMaterialRequestFormRes & {
  siteId: number;
  /** 자재 DATA materialId — 상세/게이트 동기화용 */
  materialId?: number;
  description?: string;
  /** 운영 material_request.requester_uid */
  requesterUid?: number | null;
};

type State = {
  rows: MaterialRequestExperienceRow[];
  details: Record<number, DetailExtra>;
  history: Record<number, GetMaterialRequestHistoryIdForm[]>;
};

const empty = (): State => ({ rows: [], details: {}, history: {} });

const read = (): State => {
  try {
    const r = localStorage.getItem(KEY);
    if (!r) return empty();
    const p = JSON.parse(r) as State;
    return {
      rows: p.rows ?? [],
      details: p.details ?? {},
      history: p.history ?? {},
    };
  } catch {
    return empty();
  }
};

/** 운영 syncLastHistoryDate* / insertMaterialRequestList 과 동일 규칙으로 목록·상세 lastHistoryDate 동기화 */
const syncLastHistoryDatesInState = (s: State) => {
  recomputeExperienceLastHistoryDates(s.rows, (r) => r.materialRequestId);
  for (const row of s.rows) {
    const rid = row.materialRequestId;
    if (s.details[rid]) {
      s.details[rid].lastHistoryDate = row.lastHistoryDate;
    }
  }
};

const write = (s: State) => {
  syncLastHistoryDatesInState(s);
  localStorage.setItem(KEY, JSON.stringify(s));
};

/** 목록 조회 시 write() 없이도 최근이력(7일) 빨간색이 맞도록 매 read마다 재계산 */
const readWithSyncedLastHistory = (): State => {
  const s = read();
  if (s.rows.length > 0) syncLastHistoryDatesInState(s);
  return s;
};

const now = () => new Date().toISOString();

/** 체험 모드: 합계 금액 = 단가×수량 (신규는 항상 0) */
const withSyncedMaterialPrice = (
  row: MaterialRequestExperienceRow,
): MaterialRequestExperienceRow => {
  return { ...row, price: String(materialRequestLineTotal(row)) };
};

/** 목록/합계용: 자재 DATA와 분류·카테고리·단가·금액 일치 (신규도 materialId 있으면 카탈로그 기준) */
const materialRequestRowAlignedWithCatalog = (
  row: MaterialRequestExperienceRow,
): MaterialRequestExperienceRow => {
  const mat = row.materialId ? getMaterialById(row.materialId) : null;
  if (!mat) {
    return withSyncedMaterialPrice({
      ...row,
      category1: parseExperienceRequestCategory(row.category1),
      category2: parseExperienceRequestCategory(row.category2),
      category3: parseExperienceRequestCategory(row.category3),
    });
  }
  const cls = getClassificationFromMaterialCatalogMat(mat);
  const pipe = buildParsedProductPipeFromCategories(
    mat.category1,
    mat.category2,
    mat.category3,
  );
  return withSyncedMaterialPrice({
    ...row,
    materialTypeId: cls.materialTypeId,
    supplyTypeId: cls.supplyTypeId,
    category1: parseExperienceRequestCategory(mat.category1),
    category2: parseExperienceRequestCategory(mat.category2),
    category3: parseExperienceRequestCategory(mat.category3),
    productName: parsingCategoryList(mat.productName ?? ''),
    product: pipe,
    initialQty: Number(mat.initialQty ?? row.initialQty ?? 0),
    // 과지급 의심: 지급완료+요청중 합 (운영 totalQty와 동일)
    totalQty: computeExperienceRequestListTotalQtyForMaterialId(
      Number(row.materialId),
    ),
    unitPrice: String(mat.unitPrice ?? 0),
  });
};

const typeNameFromMaterialTypeId = (materialTypeId: number) =>
  materialTypeId === 3
    ? '신규'
    : materialTypeId === 1
      ? '주자재'
      : '소모자재 및 기타';

const supplyNameFromSupplyTypeId = (supplyTypeId: number) =>
  supplyTypeId === 1 ? '지급' : '미지급';

/** 상세 메모(description): details → row → 요청 이력 코멘트 순으로 조회 */
const resolveMaterialRequestDescription = (
  s: State,
  id: number,
  row?: MaterialRequestExperienceRow,
  detail?: DetailExtra,
): string => {
  const fromDetail = detail?.description?.trim();
  if (fromDetail) return fromDetail;
  const fromRow = row?.description?.trim();
  if (fromRow) return fromRow;
  const hist = s.history[id] ?? [];
  for (let i = hist.length - 1; i >= 0; i--) {
    const entry = hist[i];
    if (entry.status?.trim() === '요청' && entry.comment?.trim()) {
      return entry.comment.trim();
    }
  }
  return '';
};

/** 자재 DATA에 해당 materialId가 있으면 상세 응답에 분류·카테고리를 맞춤 (LS에 옛 값이 남아 있어도 화면/게이트 일치) */
const mergeMaterialRequestDetailWithCatalog = (
  d: DetailExtra,
  siteId: number = EXPERIENCE_DEMO_SITE_ID,
): DetailExtra => {
  const mat = d.materialId ? getMaterialById(d.materialId) : null;
  const formCats = resolveExperienceDetailCategoriesForForm(
    siteId,
    d.category1,
    d.category2,
    d.category3,
    d.materialId,
  );
  let merged: DetailExtra;
  if (!mat) {
    merged = {
      ...d,
      category1: formCats.category1,
      category2: formCats.category2,
      category3: formCats.category3,
    };
  } else {
    const cls = getClassificationFromMaterialCatalogMat(mat);
    merged = {
      ...d,
      materialTypeId: cls.materialTypeId,
      supplyTypeId: cls.supplyTypeId,
      typeName: cls.typeName,
      supplyName: cls.supplyName,
      category1: formCats.category1,
      category2: formCats.category2,
      category3: formCats.category3,
      productName: mat.productName,
      spec: mat.spec,
      specDetail1: mat.specDetail1,
      specDetail2: mat.specDetail2,
      specDetail3: mat.specDetail3,
      size: mat.size,
      unit: mat.unit,
      unitPrice: String(mat.unitPrice ?? 0),
      vendors: mat.vendors ?? d.vendors,
    };
  }
  return {
    ...merged,
    price: String(
      materialRequestLineTotal({
        materialTypeId: merged.materialTypeId,
        unitPrice: merged.unitPrice,
        quantity: merged.quantity,
      }),
    ),
  };
};

const latestHistoryCreatedAt = (
  history: GetMaterialRequestHistoryIdForm[] | undefined,
): string | null => {
  if (!history?.length) return null;
  let max = 0;
  let best: string | null = null;
  for (const h of history) {
    const t = new Date(h.createdAt).getTime();
    if (!Number.isNaN(t) && t >= max) {
      max = t;
      best = h.createdAt;
    }
  }
  return best;
};

const syncMaterialRequestRowUpdatedAtFromHistory = (
  s: State,
  materialRequestId: number,
) => {
  const latest = latestHistoryCreatedAt(s.history[materialRequestId]);
  if (!latest) return;
  const i = s.rows.findIndex((r) => r.materialRequestId === materialRequestId);
  if (i < 0) return;
  s.rows[i] = { ...s.rows[i], updatedAt: latest };
};

export const appendMaterialRequestHistory = (
  id: number,
  entry: GetMaterialRequestHistoryIdForm,
) => {
  const s = read();
  s.history[id] = [...(s.history[id] ?? []), entry];
  syncMaterialRequestRowUpdatedAtFromHistory(s, id);
  write(s);
};

/** JSON 시드에 있는 description을 기존 LS(rows/details)에 보충 */
const backfillMaterialRequestDescriptionsFromSeed = (s: State): boolean => {
  const seeded = seed as unknown as {
    requests: { materialRequestId: number; description?: string }[];
  };
  const byId = new Map(
    (seeded.requests ?? [])
      .filter((r) => r.description?.trim())
      .map((r) => [r.materialRequestId, r.description!.trim()]),
  );
  if (byId.size === 0) return false;
  let changed = false;
  for (let i = 0; i < s.rows.length; i++) {
    const id = s.rows[i].materialRequestId;
    const desc = byId.get(id);
    if (!desc) continue;
    if (!s.rows[i].description?.trim()) {
      s.rows[i] = { ...s.rows[i], description: desc };
      changed = true;
    }
    if (s.details[id] && !s.details[id].description?.trim()) {
      s.details[id] = { ...s.details[id], description: desc };
      changed = true;
    }
  }
  return changed;
};

/** 랜딩「체험하기」— 지급요청 시드를 JSON 기준으로 다시 채움 */
export const forceReseedMaterialRequestExperienceDemo = () => {
  write(empty());
  seedMaterialRequestExperienceIfEmpty();
};

export const seedMaterialRequestExperienceIfEmpty = () => {
  const s = read();
  if (backfillMaterialRequestDescriptionsFromSeed(s)) write(s);
  if (s.rows.length > 0) {
    write(read());
    return;
  }
  seedMaterialRegisterExperienceIfEmpty();
  const sid = EXPERIENCE_DEMO_SITE_ID;
  const base = new Date();
  const addDays = (d: Date, days: number) => {
    const n = new Date(d);
    n.setDate(n.getDate() + days);
    return n;
  };
  const addHours = (d: Date, hours: number) => {
    const n = new Date(d);
    n.setHours(n.getHours() + hours);
    return n;
  };
  const ymd = (d: Date) => d.toISOString().slice(0, 10);

  const baseRow = (
    partial: Partial<MaterialRequestExperienceRow> & {
      materialRequestId: number;
    },
  ): MaterialRequestExperienceRow => ({
    materialRequestId: partial.materialRequestId,
    requestDate: partial.requestDate ?? now().slice(0, 10),
    lastHistoryDate: partial.lastHistoryDate ?? '',
    product: partial.product ?? '체험 자재',
    price: partial.price ?? '1200000',
    requestTeam: partial.requestTeam ?? '체험팀',
    requester: partial.requester ?? '체험 사용자',
    requesterUid:
      partial.requesterUid ??
      experienceRequesterUidForName(partial.requester ?? '체험 사용자'),
    status: partial.status ?? '요청',
    usedQuantity: partial.usedQuantity ?? 0,
    category1: partial.category1 ?? '철근',
    category2: partial.category2 ?? 'HRB400',
    category3: partial.category3 ?? 'D19',
    initialQty: partial.initialQty ?? 10,
    totalQty: partial.totalQty ?? 10,
    updatedAt: now(),
    createdAt: now(),
    materialTypeId: partial.materialTypeId ?? 1,
    supplyTypeId: partial.supplyTypeId ?? 1,
    productName: partial.productName ?? '체험 철근 D19',
    spec: partial.spec ?? '',
    specDetail1: partial.specDetail1 ?? '',
    specDetail2: partial.specDetail2 ?? '',
    specDetail3: partial.specDetail3 ?? '',
    size: partial.size ?? '12m',
    unit: partial.unit ?? '개',
    quantity: partial.quantity ?? 10,
    unitPrice: partial.unitPrice ?? '120000',
    vendors: partial.vendors ?? '사과농장',
    manager: partial.manager ?? '체험 관리자',
    siteId: sid,
    materialId: partial.materialId,
  });

  const seeded = seed as unknown as {
    requests: MaterialRequestExperienceRow[];
    historyByRequestId: Record<string, GetMaterialRequestHistoryIdForm[]>;
  };

  const rules = [
    {
      id: 340,
      dayOffset: -3,
      requestTeam: '배관 1팀',
      requester: '김반장',
      processed: true,
    },
    {
      id: 341,
      dayOffset: -3,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: false,
    },
    {
      id: 342,
      dayOffset: -2,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: false,
    },
    {
      id: 343,
      dayOffset: -2,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: true,
    },
    {
      id: 344,
      dayOffset: -3,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: false,
    },
    {
      id: 345,
      dayOffset: -1,
      requestTeam: '배관 1팀',
      requester: '김반장',
      processed: true,
    },
    {
      id: 346,
      dayOffset: -2,
      requestTeam: '사과 1팀',
      requester: '사과장',
      processed: true,
    },
    {
      id: 347,
      dayOffset: -1,
      requestTeam: '사과 1팀',
      requester: '사과장',
      processed: true,
    },
  ] as const;

  const byId = new Map(
    (seeded.requests ?? []).map((r) => [r.materialRequestId, r]),
  );
  s.rows = rules
    .map((rule) => {
      const baseReq = byId.get(rule.id);
      if (!baseReq) return null;
      const reqAt = addDays(base, rule.dayOffset);
      // 상태는 DB 시드(고정값)를 그대로 사용 (요청/반려/취소/지급완료/요청취소 등 혼재)
      const status = baseReq.status;
      const isProcessed = status !== '요청';
      const processedAt = isProcessed ? addHours(reqAt, 3) : null;
      return baseRow({
        ...baseReq,
        siteId: sid,
        requestTeam: rule.requestTeam,
        requester: rule.requester,
        requestDate: ymd(reqAt),
        status,
        manager: isProcessed ? '이대리' : '',
        createdAt: reqAt.toISOString(),
        // updatedAt — 이력 구성 후 sync / lastHistoryDate — write() 시 백엔드 규칙으로 재계산
        // product는 화면 표시용이므로 { } 처리된 카테고리 기반으로 재생성
        product: buildParsedProductPipeFromCategories(
          baseReq.category1,
          baseReq.category2,
          baseReq.category3,
        ),
      });
    })
    .filter(Boolean) as MaterialRequestExperienceRow[];

  const detail = (id: number, extra?: Partial<DetailExtra>): DetailExtra => ({
    id,
    materialId: 620000 + id,
    requestDate: now().slice(0, 10),
    lastHistoryDate: '',
    status: '요청',
    requestTeam: '체험팀',
    requester: '체험 사용자',
    quantity: 10,
    price: '1200000',
    category1: '철근',
    category2: 'HRB400',
    category3: 'D19',
    vendors: '사과농장',
    description: '체험 모드 상세',
    materialTypeId: 1,
    supplyTypeId: 1,
    productName: '체험 철근 D19',
    requesterUid: 999001,
    typeName: '주자재',
    supplyName: '지급',
    ...extra,
  });

  for (const row of s.rows) {
    const id = row.materialRequestId;
    s.details[id] = detail(id, {
      materialId: row.materialId ?? (0 as any),
      requestDate: row.requestDate,
      lastHistoryDate: row.lastHistoryDate,
      status: row.status,
      requestTeam: row.requestTeam,
      requester: row.requester,
      requesterUid:
        row.requesterUid ?? experienceRequesterUidForName(row.requester),
      materialTypeId: row.materialTypeId,
      supplyTypeId: row.supplyTypeId,
      productName: row.productName,
      category1: row.category1,
      category2: row.category2,
      category3: row.category3,
      unitPrice: String(row.unitPrice ?? ''),
      quantity: row.quantity,
      vendors: row.vendors,
      description: row.description ?? '',
    });
    // 이력은 history 기준으로, "최신이 맨 위" 정렬을 지킴
    // 코멘트는 기존 JSON(history)에서 2번째(처리) 코멘트를 최대한 보존
    const reqAt = new Date(`${row.requestDate}T00:00:00.000Z`);
    const processedAt = row.manager ? addHours(reqAt, 3) : null;
    const seededHistory = seeded.historyByRequestId?.[String(id)] ?? [];
    const processedComment =
      seededHistory.length >= 2 ? (seededHistory[1]?.comment ?? '') : '';

    const history: GetMaterialRequestHistoryIdForm[] = [];
    if (processedAt) {
      history.push({
        createdAt: processedAt.toISOString(),
        changer: row.manager,
        status: row.status,
        comment: processedComment,
      });
    }
    history.push({
      createdAt: reqAt.toISOString(),
      changer: row.requester,
      status: '요청',
      comment:
        seededHistory[0]?.comment?.trim() || row.description?.trim() || '',
    });
    s.history[id] = history;
    syncMaterialRequestRowUpdatedAtFromHistory(s, id);
  }

  for (let i = 0; i < s.rows.length; i++) {
    s.rows[i] = withSyncedMaterialPrice(s.rows[i]);
    const rid = s.rows[i].materialRequestId;
    if (s.details[rid]) {
      s.details[rid] = {
        ...s.details[rid],
        price: s.rows[i].price,
        quantity: s.rows[i].quantity,
      };
    }
  }
  // 최초 시드만 요청·반려 상단 형태 유지 (이후 상태변경은 updatedAt=now → 맨 위)
  applyExperienceSeedListSortTimestamps(s.rows);
  write(s);
};

export const apiOk = <T>(result: T) => ({
  data: { code: '0000', message: '', result },
  status: 200 as const,
});

export const filterMaterialRequestRows = (
  rows: (GetMaterialRequestFormRes & { siteId: number })[],
  siteIds: number[],
  gubun: string,
) => {
  let r = rows.filter((x) => siteIds.includes(Number(x.siteId)));
  if (gubun === '2') r = r.filter((x) => Number(x.materialTypeId) === 1);
  if (gubun === '3') r = r.filter((x) => Number(x.materialTypeId) !== 1);
  return sortExperienceRequestListItems(r);
};

export const getMaterialRequestSlice = (
  siteIds: number[],
  gubun: string,
  pageNo: number,
  limit: number,
) => {
  seedMaterialRequestExperienceIfEmpty();
  const aligned = readWithSyncedLastHistory().rows.map(
    materialRequestRowAlignedWithCatalog,
  );
  const all = filterMaterialRequestRows(aligned, siteIds, gubun);
  const start = (pageNo - 1) * limit;
  const slice = all.slice(start, start + limit);
  return { res: slice, totalCount: all.length };
};

export const getMaterialRequestRowsForSite = (siteId: number) => {
  seedMaterialRequestExperienceIfEmpty();
  return readWithSyncedLastHistory()
    .rows.filter((r) => Number(r.siteId) === Number(siteId))
    .map(materialRequestRowAlignedWithCatalog);
};

export const getMaterialRequestDetail = (
  id: number | null,
): DetailExtra | null => {
  if (!id) return null;
  seedMaterialRequestExperienceIfEmpty();
  const s = readWithSyncedLastHistory();
  const row = s.rows.find((r) => r.materialRequestId === id);
  if (s.details[id]) {
    const merged = mergeMaterialRequestDetailWithCatalog(
      s.details[id],
      row?.siteId ?? EXPERIENCE_DEMO_SITE_ID,
    );
    return {
      ...merged,
      description: resolveMaterialRequestDescription(s, id, row, s.details[id]),
    };
  }
  if (!row) return null;
  const materialId = row.materialId ?? 620000 + id;
  const base: DetailExtra = {
    id,
    materialId,
    requestDate: row.requestDate,
    lastHistoryDate: row.lastHistoryDate,
    status: row.status,
    requestTeam: row.requestTeam,
    requester: row.requester,
    quantity: row.quantity,
    price: row.price,
    unitPrice: String(row.unitPrice ?? ''),
    category1: row.category1,
    category2: row.category2,
    category3: row.category3,
    vendors: row.vendors,
    description: resolveMaterialRequestDescription(s, id, row),
    materialTypeId: row.materialTypeId,
    supplyTypeId: row.supplyTypeId,
    productName: row.productName,
    spec: row.spec,
    specDetail1: row.specDetail1,
    specDetail2: row.specDetail2,
    specDetail3: row.specDetail3,
    size: row.size,
    unit: row.unit,
    requesterUid:
      row.requesterUid ?? experienceRequesterUidForName(row.requester),
    typeName: typeNameFromMaterialTypeId(row.materialTypeId),
    supplyName:
      row.materialTypeId === 3
        ? '미지정'
        : supplyNameFromSupplyTypeId(row.supplyTypeId),
  };
  return mergeMaterialRequestDetailWithCatalog(
    base,
    row.siteId ?? EXPERIENCE_DEMO_SITE_ID,
  );
};

export const getMaterialRequestHistory = (id: number | null) => {
  if (!id) return [];
  seedMaterialRequestExperienceIfEmpty();
  return read().history[id] ?? [];
};

export const updateMaterialRequestRow = (
  materialRequestId: number,
  patch: Partial<GetMaterialRequestFormRes>,
) => {
  const s = read();
  const i = s.rows.findIndex((r) => r.materialRequestId === materialRequestId);
  if (i < 0) return false;
  const merged = {
    ...s.rows[i],
    ...patch,
    updatedAt: patch.updatedAt ?? now(),
  };
  const nextStatus = String(patch.status ?? merged.status ?? '').trim();
  if (nextStatus === '지급완료') {
    const payQty = Number(
      patch.quantity ?? patch.usedQuantity ?? merged.quantity ?? 0,
    );
    merged.quantity = payQty;
    merged.usedQuantity = payQty;
    if (!String(merged.manager ?? '').trim()) merged.manager = '이대리';
  }
  s.rows[i] = withSyncedMaterialPrice(merged);
  if (
    patch.category1 !== undefined ||
    patch.category2 !== undefined ||
    patch.category3 !== undefined
  ) {
    const r = s.rows[i];
    s.rows[i] = withSyncedMaterialPrice({
      ...r,
      product: buildParsedProductPipeFromCategories(
        r.category1,
        r.category2,
        r.category3,
      ),
    });
  }
  if (s.details[materialRequestId]) {
    const prev = s.details[materialRequestId];
    const next: DetailExtra = { ...prev };
    if (patch.status !== undefined) next.status = patch.status;
    if (patch.vendors !== undefined) next.vendors = patch.vendors;
    if (patch.category1 !== undefined) next.category1 = patch.category1;
    if (patch.category2 !== undefined) next.category2 = patch.category2;
    if (patch.category3 !== undefined) next.category3 = patch.category3;
    if (patch.productName !== undefined) next.productName = patch.productName;
    if (patch.materialTypeId !== undefined) {
      next.materialTypeId = patch.materialTypeId;
      next.typeName = typeNameFromMaterialTypeId(patch.materialTypeId);
    }
    if (patch.supplyTypeId !== undefined) {
      next.supplyTypeId = patch.supplyTypeId;
      next.supplyName = supplyNameFromSupplyTypeId(patch.supplyTypeId);
    }
    if (patch.requestTeam !== undefined) next.requestTeam = patch.requestTeam;
    if (patch.requester !== undefined) next.requester = patch.requester;
    next.quantity = s.rows[i].quantity;
    next.price = String(s.rows[i].price);
    if (nextStatus === '지급완료') next.status = '지급완료';
    s.details[materialRequestId] = next;
  }
  write(s);
  const materialId = Number(s.rows[i].materialId ?? 0);
  if (nextStatus === '지급완료' && materialId) getMaterialById(materialId);
  return true;
};

export const patchMaterialRequestDetail = (
  id: number,
  patch: Partial<
    Pick<GetMaterialRequestDetailIdForm, 'vendors' | 'description'>
  >,
) => {
  const s = read();
  if (!s.details[id]) s.details[id] = getMaterialRequestDetail(id)!;
  s.details[id] = { ...s.details[id], ...patch };
  write(s);
};

export const setMaterialRequestProduct = (
  id: number,
  materialId: number | null,
) => {
  const mat =
    materialId != null && materialId > 0 ? getMaterialById(materialId) : null;
  const cls = mat ? getClassificationFromMaterialCatalogMat(mat) : null;
  const pipe = mat
    ? buildParsedProductPipeFromCategories(
        mat.category1,
        mat.category2,
        mat.category3,
      )
    : '';

  const s = read();
  const i = s.rows.findIndex((r) => r.materialRequestId === id);
  if (i >= 0) {
    s.rows[i] = withSyncedMaterialPrice({
      ...s.rows[i],
      status: '요청',
      materialId: materialId ?? s.rows[i].materialId,
      ...(mat && cls
        ? {
            product: pipe,
            category1: mat.category1,
            category2: mat.category2,
            category3: mat.category3,
            productName: mat.productName,
            materialTypeId: cls.materialTypeId,
            supplyTypeId: cls.supplyTypeId,
            spec: mat.spec,
            specDetail1: mat.specDetail1,
            specDetail2: mat.specDetail2,
            specDetail3: mat.specDetail3,
            size: mat.size,
            unit: mat.unit,
            unitPrice: String(mat.unitPrice ?? 0),
            vendors: mat.vendors || s.rows[i].vendors,
          }
        : {}),
      updatedAt: now(),
    });
  }
  if (!s.details[id]) s.details[id] = getMaterialRequestDetail(id)!;
  s.details[id] = {
    ...s.details[id],
    status: '요청',
    materialId: materialId ?? s.details[id].materialId,
    ...(mat && cls
      ? {
          category1: mat.category1,
          category2: mat.category2,
          category3: mat.category3,
          productName: mat.productName,
          materialTypeId: cls.materialTypeId,
          supplyTypeId: cls.supplyTypeId,
          typeName: cls.typeName,
          supplyName: cls.supplyName,
        }
      : {}),
    ...(i >= 0
      ? {
          quantity: s.rows[i].quantity,
          price: String(s.rows[i].price),
        }
      : {}),
  };
  write(s);
};

export type AppendMaterialRequestContext = {
  requester?: string;
  requesterUid?: number | null;
};

export const appendMaterialRequestRows = (
  forms: PostMaterialRequestListApiForm[],
  ctx?: AppendMaterialRequestContext,
) => {
  const requester = ctx?.requester?.trim() || '체험 사용자';
  const requesterUid = ctx?.requesterUid ?? EXPERIENCE_DEMO_USER_UID;
  const s = read();
  let nextId =
    s.rows.reduce((m, r) => Math.max(m, r.materialRequestId), 720000) + 1;
  for (const f of forms) {
    const siteId = Number(f.siteId ?? EXPERIENCE_DEMO_SITE_ID);
    const hasMaterialId =
      f.materialId != null &&
      f.materialId !== 0 &&
      !Number.isNaN(Number(f.materialId));
    const resolvedMaterialId = hasMaterialId
      ? Number(f.materialId)
      : insertNewMaterialFromExperienceRequest({
          siteId,
          category1: f.category1 ?? '',
          category2: f.category2 ?? '',
          category3: f.category3 ?? '',
          productName: f.productName,
          unit: f.unit?.trim() || '개',
        });
    const isNewProduct = !hasMaterialId;
    const mat = hasMaterialId ? getMaterialById(resolvedMaterialId) : null;
    const resolvedUnit =
      f.unit?.trim() || String(mat?.unit ?? '').trim() || '개';
    const shouldAutoReject = shouldAutoRejectExperienceUnpaidExistingMaterial(
      hasMaterialId,
      mat?.supplyName,
    );
    const cls = mat
      ? getClassificationFromMaterialCatalogMat(mat)
      : {
          materialTypeId: isNewProduct ? 3 : 1,
          supplyTypeId: 1,
          typeName: isNewProduct ? '신규' : '주자재',
          supplyName: isNewProduct ? '미지정' : '지급',
        };
    const c1 = mat?.category1 ?? f.category1 ?? '';
    const c2 = mat?.category2 ?? f.category2 ?? '';
    const c3 = mat?.category3 ?? f.category3 ?? '';
    const pipe = buildParsedProductPipeFromCategories(c1, c2, c3);
    const productName = mat?.productName ?? f.productName;

    let row: MaterialRequestExperienceRow = {
      materialRequestId: nextId++,
      requestDate: now().slice(0, 10),
      lastHistoryDate: '',
      product: pipe || f.productName,
      price: '0',
      requestTeam: f.requestTeam ?? '체험팀',
      requester,
      requesterUid,
      status: shouldAutoReject ? '반려' : '요청',
      usedQuantity: 0,
      category1: c1,
      category2: c2,
      category3: c3,
      initialQty: Number(f.quantity ?? 0),
      totalQty: Number(f.quantity ?? 0),
      updatedAt: now(),
      createdAt: now(),
      materialTypeId: cls.materialTypeId,
      supplyTypeId: cls.supplyTypeId,
      productName,
      spec: mat?.spec ?? '',
      specDetail1: mat?.specDetail1 ?? '',
      specDetail2: mat?.specDetail2 ?? '',
      specDetail3: mat?.specDetail3 ?? '',
      size: mat?.size ?? '',
      unit: resolvedUnit,
      quantity: Number(f.quantity ?? 0),
      unitPrice: mat != null ? String(mat.unitPrice ?? 0) : '0',
      vendors: mat?.vendors ?? '',
      manager: '',
      siteId,
      materialId: resolvedMaterialId,
      description: f.description ?? '',
    };
    row = withSyncedMaterialPrice(row);
    s.rows.push(row);
    s.details[row.materialRequestId] = {
      id: row.materialRequestId,
      materialId: resolvedMaterialId,
      requestDate: row.requestDate,
      lastHistoryDate: row.lastHistoryDate,
      status: row.status,
      requestTeam: row.requestTeam,
      requester: row.requester,
      requesterUid: row.requesterUid ?? requesterUid,
      quantity: row.quantity,
      price: row.price,
      category1: row.category1,
      category2: row.category2,
      category3: row.category3,
      vendors: row.vendors,
      description: f.description ?? '',
      materialTypeId: row.materialTypeId,
      supplyTypeId: row.supplyTypeId,
      productName,
      typeName: cls.typeName,
      supplyName: cls.supplyName,
    };
    write(s);
    appendMaterialRequestHistory(row.materialRequestId, {
      createdAt: now(),
      changer: requester,
      status: shouldAutoReject ? '반려' : row.status,
      comment: shouldAutoReject ? AUTO_REJECT_COMMENT : (f.description ?? ''),
    });
    if (shouldAutoReject) {
      addExperienceNotification({
        requestType: '1',
        requestId: row.materialRequestId,
        status: '5',
      });
    }
  }
};

/** 자재 DATA에서 분류·카테고리 변경 시, 동일 materialId를 참조하는 자재 요청 행·상세를 맞춤 */
export const syncMaterialRequestsForCatalogMaterial = (
  materialId: number,
  options?: { changer?: string },
) => {
  const mat = getMaterialById(materialId);
  if (!mat) return;
  const cls = getClassificationFromMaterialCatalogMat(mat);
  const pipe = buildParsedProductPipeFromCategories(
    mat.category1,
    mat.category2,
    mat.category3,
  );
  const shouldAutoReject =
    cls.supplyTypeId === UNPAID_SUPPLY_TYPE_ID ||
    String(mat.supplyName ?? '').trim() === '미지급';
  const changer = options?.changer?.trim() || '체험 사용자';
  const rejectedIds: number[] = [];
  const s = read();
  let changed = false;
  const ts = now();
  for (let i = 0; i < s.rows.length; i++) {
    const rid = s.rows[i].materialRequestId;
    const mid = s.rows[i].materialId ?? s.details[rid]?.materialId;
    if (mid !== materialId) continue;
    const wasPending = isExperiencePendingRequestStatus(s.rows[i].status);
    s.rows[i] = withSyncedMaterialPrice({
      ...s.rows[i],
      materialId: materialId,
      materialTypeId: cls.materialTypeId,
      supplyTypeId: cls.supplyTypeId,
      category1: mat.category1,
      category2: mat.category2,
      category3: mat.category3,
      productName: mat.productName,
      product: pipe,
      spec: mat.spec,
      specDetail1: mat.specDetail1,
      specDetail2: mat.specDetail2,
      specDetail3: mat.specDetail3,
      size: mat.size,
      unit: mat.unit,
      unitPrice: String(mat.unitPrice ?? 0),
      vendors: mat.vendors || s.rows[i].vendors,
      updatedAt: ts,
    });
    changed = true;
    if (shouldAutoReject && wasPending) {
      s.rows[i] = { ...s.rows[i], status: '반려', updatedAt: ts };
      s.history[rid] = [
        ...(s.history[rid] ?? []),
        {
          createdAt: ts,
          changer,
          status: '반려',
          comment: AUTO_REJECT_COMMENT,
        },
      ];
      rejectedIds.push(rid);
    }
    if (s.details[rid]) {
      s.details[rid] = {
        ...s.details[rid],
        materialTypeId: cls.materialTypeId,
        supplyTypeId: cls.supplyTypeId,
        typeName: cls.typeName,
        supplyName: cls.supplyName,
        category1: mat.category1,
        category2: mat.category2,
        category3: mat.category3,
        productName: mat.productName,
        materialId,
        quantity: s.rows[i].quantity,
        price: String(s.rows[i].price),
        ...(shouldAutoReject && wasPending ? { status: '반려' } : {}),
      };
    }
  }
  if (changed) write(s);
  for (const requestId of rejectedIds) {
    addExperienceNotification({
      requestType: '1',
      requestId,
      status: '5',
    });
  }
};
