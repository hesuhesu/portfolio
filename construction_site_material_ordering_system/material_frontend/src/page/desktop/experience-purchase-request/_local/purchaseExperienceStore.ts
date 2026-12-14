import type {
  GetPurchaseDetailIdForm,
  GetPurchaseHistoryIdForm,
  GetPurchaseResForm,
} from '../../../../interface/purchase';
import { purchaseLineTotal } from '../../../../common/experience/experienceRequestAmount';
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
import seed from './experiencePurchaseRequestSeed.json';

const KEY = 'cmos_exp_purchase_v1';

export type PurchaseExperienceRow = GetPurchaseResForm & {
  siteId: number;
  materialId?: number;
  description?: string;
  destination?: string;
  lastHistoryDate?: string;
  requesterUid?: number | null;
};

type PurchaseDetailView = GetPurchaseDetailIdForm & {
  productName?: string;
  requesterUid?: number;
  unitPrice?: string;
  lastHistoryDate?: string;
};

type State = {
  rows: PurchaseExperienceRow[];
  details: Record<number, PurchaseDetailView>;
  history: Record<number, GetPurchaseHistoryIdForm[]>;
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

const syncLastHistoryDatesInState = (s: State) => {
  recomputeExperienceLastHistoryDates(s.rows, (r) => r.purchaseId);
  for (const row of s.rows) {
    const id = row.purchaseId;
    if (s.details[id]) {
      s.details[id] = {
        ...s.details[id],
        lastHistoryDate: row.lastHistoryDate,
      };
    }
  }
};

const write = (s: State) => {
  syncLastHistoryDatesInState(s);
  localStorage.setItem(KEY, JSON.stringify(s));
};

const readWithSyncedLastHistory = (): State => {
  const s = read();
  if (s.rows.length > 0) syncLastHistoryDatesInState(s);
  return s;
};

const now = () => new Date().toISOString();

const withSyncedPurchaseAmount = (
  row: PurchaseExperienceRow,
): PurchaseExperienceRow => {
  return { ...row, amount: String(purchaseLineTotal(row)) };
};

const purchaseRowAlignedWithCatalog = (
  row: PurchaseExperienceRow,
): PurchaseExperienceRow => {
  const mat = row.materialId ? getMaterialById(row.materialId) : null;
  if (!mat) {
    return withSyncedPurchaseAmount({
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
  return withSyncedPurchaseAmount({
    ...row,
    materialTypeId: cls.materialTypeId,
    supplyTypeId: cls.supplyTypeId,
    category1: parseExperienceRequestCategory(mat.category1),
    category2: parseExperienceRequestCategory(mat.category2),
    category3: parseExperienceRequestCategory(mat.category3),
    productName: parsingCategoryList(mat.productName ?? ''),
    product: pipe,
    initialQty: Number((mat as any).initialQty ?? (row as any).initialQty ?? 0),
    // 과지급 의심: 지급완료+요청중 합 (운영 totalQty와 동일)
    totalQty: computeExperienceRequestListTotalQtyForMaterialId(
      Number(row.materialId),
    ),
    unitPrice: String(mat.unitPrice ?? 0),
  });
};

/** 상세 메모(description): details → row → 요청 이력 코멘트 순으로 조회 */
const resolvePurchaseDescription = (
  s: State,
  id: number,
  row?: PurchaseExperienceRow,
  detail?: PurchaseDetailView,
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

const mergePurchaseDetailWithCatalog = (
  d: PurchaseDetailView,
  siteId: number = EXPERIENCE_DEMO_SITE_ID,
): PurchaseDetailView => {
  const mat = d.materialId ? getMaterialById(d.materialId) : null;
  const formCats = resolveExperienceDetailCategoriesForForm(
    siteId,
    d.category1,
    d.category2,
    d.category3,
    d.materialId,
  );
  let merged: PurchaseDetailView;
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
    amount: String(
      purchaseLineTotal({
        materialTypeId: merged.materialTypeId,
        unitPrice: merged.unitPrice,
        quantity: merged.quantity,
      }),
    ),
  };
};

const latestHistoryCreatedAt = (
  history: GetPurchaseHistoryIdForm[] | undefined,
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

const syncPurchaseRowFromHistory = (s: State, purchaseId: number) => {
  const latest = latestHistoryCreatedAt(s.history[purchaseId]);
  if (!latest) return;
  const i = s.rows.findIndex((r) => r.purchaseId === purchaseId);
  if (i < 0) return;
  s.rows[i] = { ...s.rows[i], updatedAt: latest };
};

export const appendPurchaseHistory = (
  id: number,
  entry: GetPurchaseHistoryIdForm,
) => {
  const s = read();
  s.history[id] = [...(s.history[id] ?? []), entry];
  syncPurchaseRowFromHistory(s, id);
  write(s);
};

/** JSON 시드에 있는 description을 기존 LS(rows/details)에 보충 */
const backfillPurchaseDescriptionsFromSeed = (s: State): boolean => {
  const seeded = seed as unknown as {
    requests: {
      purchaseId: number;
      description?: string;
      destination?: string;
    }[];
  };
  const byId = new Map(
    (seeded.requests ?? [])
      .filter((r) => r.description?.trim())
      .map((r) => [r.purchaseId, r.description!.trim()]),
  );
  if (byId.size === 0) return false;
  let changed = false;
  for (let i = 0; i < s.rows.length; i++) {
    const id = s.rows[i].purchaseId;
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

/** 랜딩「체험하기」— 구매요청 시드를 JSON 기준으로 다시 채움 */
export const forceReseedPurchaseExperienceDemo = () => {
  write(empty());
  seedPurchaseExperienceIfEmpty();
};

export const seedPurchaseExperienceIfEmpty = () => {
  const s = read();
  if (backfillPurchaseDescriptionsFromSeed(s)) write(s);
  if (s.rows.length > 0) return;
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
    partial: Partial<PurchaseExperienceRow> & { purchaseId: number },
  ): PurchaseExperienceRow => ({
    purchaseId: partial.purchaseId,
    requestDate: partial.requestDate ?? now().slice(0, 10),
    dueDate: partial.dueDate ?? now().slice(0, 10),
    product: partial.product ?? '체험 자재',
    amount: partial.amount ?? '1200000',
    requestTeam: partial.requestTeam ?? '체험팀',
    requester: partial.requester ?? '체험 사용자',
    requesterUid:
      partial.requesterUid ??
      experienceRequesterUidForName(partial.requester ?? '체험 사용자'),
    lastHistoryDate: partial.lastHistoryDate ?? '',
    status: partial.status ?? '요청',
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
    requests: PurchaseExperienceRow[];
    historyByPurchaseId: Record<string, GetPurchaseHistoryIdForm[]>;
  };

  const rules = [
    {
      id: 215,
      dayOffset: -3,
      requestTeam: '배관 1팀',
      requester: '김반장',
      processed: true,
    },
    {
      id: 216,
      dayOffset: -3,
      requestTeam: '배관 1팀',
      requester: '김반장',
      processed: false,
    },
    {
      id: 217,
      dayOffset: -2,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: false,
    },
    {
      id: 218,
      dayOffset: -2,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: true,
    },
    {
      id: 219,
      dayOffset: -1,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: false,
    },
    {
      id: 220,
      dayOffset: -2,
      requestTeam: '배관 1팀',
      requester: '김반장',
      processed: true,
    },
    {
      id: 221,
      dayOffset: -1,
      requestTeam: '사과 1팀',
      requester: '사과장',
      processed: true,
    },
    {
      id: 222,
      dayOffset: -1,
      requestTeam: '배관 1팀',
      requester: '홍반장',
      processed: true,
    },
    {
      id: 223,
      dayOffset: -3,
      requestTeam: '사과 1팀',
      requester: '사과장',
      processed: true,
    },
  ] as const;

  const byId = new Map((seeded.requests ?? []).map((r) => [r.purchaseId, r]));
  s.rows = rules
    .map((rule) => {
      const baseReq = byId.get(rule.id);
      if (!baseReq) return null;
      const reqAt = addDays(base, rule.dayOffset);
      // 상태는 DB 시드(고정값)를 그대로 사용 (요청/반려/취소/지급완료/발주완료 혼재)
      const status = baseReq.status;
      const isProcessed = status !== '요청';
      const processedAt = isProcessed ? addHours(reqAt, 3) : null;
      // 납기일: "PIPE | 동관 | 1-1/8\"" 1건만 요청일+3일, 나머지는 없음(빈 문자열)
      const dueDate = baseReq.purchaseId === 215 ? ymd(addDays(reqAt, 3)) : '';
      return baseRow({
        ...baseReq,
        siteId: sid,
        requestTeam: rule.requestTeam,
        requester: rule.requester,
        requestDate: ymd(reqAt),
        status,
        dueDate,
        manager: isProcessed ? '이대리' : '',
        createdAt: reqAt.toISOString(),
        product: buildParsedProductPipeFromCategories(
          baseReq.category1,
          baseReq.category2,
          baseReq.category3,
        ),
      });
    })
    .filter(Boolean) as PurchaseExperienceRow[];

  const detail = (
    id: number,
    extra?: Partial<PurchaseDetailView>,
  ): PurchaseDetailView => ({
    purchaseId: id,
    requestDate: now().slice(0, 10),
    dueDate: now().slice(0, 10),
    status: '요청',
    quantity: '10',
    amount: '1200000',
    requestTeam: '체험팀',
    requester: '체험 사용자',
    userName: '체험 사용자',
    destination: '현장 창고',
    vendors: '사과농장',
    description: '체험 모드 상세',
    category1: '철근',
    category2: 'HRB400',
    category3: 'D19',
    materialId: 630001,
    materialTypeId: 1,
    supplyTypeId: 1,
    productName: '체험 철근 D19',
    requesterUid: 999001,
    ...extra,
  });

  for (const row of s.rows) {
    const id = row.purchaseId;
    s.details[id] = detail(id, {
      requestDate: row.requestDate,
      dueDate: row.dueDate,
      status: row.status,
      quantity: String(row.quantity),
      amount: row.amount,
      requestTeam: row.requestTeam,
      requester: row.requester,
      userName: row.requester,
      destination: row.destination ?? '현장 창고',
      vendors: row.vendors,
      description: row.description ?? '',
      category1: row.category1,
      category2: row.category2,
      category3: row.category3,
      materialId: row.materialId ?? (0 as any),
      materialTypeId: row.materialTypeId,
      supplyTypeId: row.supplyTypeId,
      requesterUid:
        row.requesterUid ?? experienceRequesterUidForName(row.requester),
      lastHistoryDate: row.lastHistoryDate,
    });
    // 이력은 history 기준으로, "최신이 맨 위" 정렬을 지킴
    const reqAt = new Date(`${row.requestDate}T00:00:00.000Z`);
    const processedAt = row.manager ? addHours(reqAt, 3) : null;
    const seededHistory = seeded.historyByPurchaseId?.[String(id)] ?? [];
    const processedComment =
      seededHistory.length >= 2 ? (seededHistory[1]?.comment ?? '') : '';

    const history: GetPurchaseHistoryIdForm[] = [];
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
    syncPurchaseRowFromHistory(s, id);
  }

  for (let i = 0; i < s.rows.length; i++) {
    s.rows[i] = withSyncedPurchaseAmount(s.rows[i]);
    const pid = s.rows[i].purchaseId;
    if (s.details[pid]) {
      s.details[pid] = {
        ...s.details[pid],
        quantity: String(s.rows[i].quantity),
        amount: String(s.rows[i].amount),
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

export const filterPurchaseRows = (
  rows: (GetPurchaseResForm & { siteId: number })[],
  siteIds: number[],
  gubun: string,
) => {
  let r = rows.filter((x) => siteIds.includes(Number(x.siteId)));
  if (gubun === '2') r = r.filter((x) => Number(x.materialTypeId) === 1);
  if (gubun === '3') r = r.filter((x) => Number(x.materialTypeId) !== 1);
  return sortExperienceRequestListItems(r);
};

export const getPurchaseSlice = (
  siteIds: number[],
  gubun: string,
  pageNo: number,
  limit: number,
) => {
  seedPurchaseExperienceIfEmpty();
  const aligned = readWithSyncedLastHistory().rows.map(
    purchaseRowAlignedWithCatalog,
  );
  const all = filterPurchaseRows(aligned, siteIds, gubun);
  const start = (pageNo - 1) * limit;
  const slice = all.slice(start, start + limit);
  return { res: slice, totalCount: all.length };
};

export const getPurchaseRowsForSite = (siteId: number) => {
  seedPurchaseExperienceIfEmpty();
  return readWithSyncedLastHistory()
    .rows.filter((r) => Number(r.siteId) === Number(siteId))
    .map(purchaseRowAlignedWithCatalog);
};

export const getPurchaseDetail = (
  id: number | null,
): PurchaseDetailView | null => {
  if (!id) return null;
  seedPurchaseExperienceIfEmpty();
  const s = readWithSyncedLastHistory();
  const row = s.rows.find((r) => r.purchaseId === id);
  if (s.details[id]) {
    const merged = mergePurchaseDetailWithCatalog(
      s.details[id],
      row?.siteId ?? EXPERIENCE_DEMO_SITE_ID,
    );
    return {
      ...merged,
      lastHistoryDate: row?.lastHistoryDate ?? merged.lastHistoryDate,
      requesterUid:
        row?.requesterUid ??
        merged.requesterUid ??
        experienceRequesterUidForName(row?.requester),
      description: resolvePurchaseDescription(s, id, row, s.details[id]),
    };
  }
  if (!row) return null;
  const materialId = row.materialId ?? 610000 + row.purchaseId;
  const base: PurchaseDetailView = {
    purchaseId: row.purchaseId,
    requestDate: row.requestDate,
    dueDate: row.dueDate,
    status: row.status,
    quantity: String(row.quantity),
    amount: row.amount,
    unitPrice: String(row.unitPrice ?? ''),
    requestTeam: row.requestTeam,
    requester: row.requester,
    userName: row.requester,
    destination:
      (row as PurchaseExperienceRow & { destination?: string }).destination ??
      '',
    vendors: row.vendors,
    description: resolvePurchaseDescription(s, id, row),
    category1: row.category1,
    category2: row.category2,
    category3: row.category3,
    materialId,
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
    lastHistoryDate: row.lastHistoryDate ?? '',
  };
  return mergePurchaseDetailWithCatalog(
    base,
    row.siteId ?? EXPERIENCE_DEMO_SITE_ID,
  );
};

export const getPurchaseHistory = (id: number | null) => {
  if (!id) return [];
  seedPurchaseExperienceIfEmpty();
  return read().history[id] ?? [];
};

export const updatePurchaseRow = (
  purchaseId: number,
  patch: Partial<GetPurchaseResForm>,
) => {
  const s = read();
  const i = s.rows.findIndex((r) => r.purchaseId === purchaseId);
  if (i < 0) return false;
  const merged = {
    ...s.rows[i],
    ...patch,
    updatedAt: patch.updatedAt ?? now(),
  };
  s.rows[i] = withSyncedPurchaseAmount(merged);
  if (
    patch.category1 !== undefined ||
    patch.category2 !== undefined ||
    patch.category3 !== undefined
  ) {
    const r = s.rows[i];
    s.rows[i] = withSyncedPurchaseAmount({
      ...r,
      product: buildParsedProductPipeFromCategories(
        r.category1,
        r.category2,
        r.category3,
      ),
    });
  }
  if (s.details[purchaseId]) {
    const prev = s.details[purchaseId];
    const next: PurchaseDetailView = { ...prev };
    if (patch.status !== undefined) next.status = patch.status;
    if (patch.dueDate !== undefined) next.dueDate = patch.dueDate;
    if (patch.requestDate !== undefined) next.requestDate = patch.requestDate;
    if (patch.vendors !== undefined) next.vendors = patch.vendors;
    if (patch.category1 !== undefined) next.category1 = patch.category1;
    if (patch.category2 !== undefined) next.category2 = patch.category2;
    if (patch.category3 !== undefined) next.category3 = patch.category3;
    if (patch.productName !== undefined) next.productName = patch.productName;
    if (patch.materialTypeId !== undefined)
      next.materialTypeId = patch.materialTypeId;
    if (patch.supplyTypeId !== undefined)
      next.supplyTypeId = patch.supplyTypeId;
    if (patch.requestTeam !== undefined) next.requestTeam = patch.requestTeam;
    if (patch.requester !== undefined) {
      next.requester = patch.requester;
      next.userName = patch.requester;
    }
    next.quantity = String(s.rows[i].quantity);
    next.amount = String(s.rows[i].amount);
    if (patch.status !== undefined) next.status = patch.status;
    s.details[purchaseId] = next;
  }
  write(s);
  const nextStatus = String(patch.status ?? s.rows[i].status ?? '').trim();
  const materialId = Number(s.rows[i].materialId ?? 0);
  if (nextStatus === '지급완료' && materialId) getMaterialById(materialId);
  return true;
};

export const patchPurchaseDetail = (
  id: number,
  patch: Partial<GetPurchaseDetailIdForm>,
) => {
  const s = read();
  if (!s.details[id]) s.details[id] = getPurchaseDetail(id)!;
  s.details[id] = { ...s.details[id], ...patch };
  write(s);
};

type AppendPurchaseContext = {
  requester?: string;
  requesterUid?: number | null;
};

export const appendPurchaseRows = (
  forms: {
    siteId: number;
    productName: string;
    quantity: number | null;
    materialId?: number | null;
    category1?: string;
    category2?: string;
    category3?: string;
    requestTeam?: string;
    requester?: string;
    requesterUid?: number | null;
    description?: string;
    comment?: string;
    unit?: string;
  }[],
  ctx?: AppendPurchaseContext,
) => {
  const defaultRequester = ctx?.requester?.trim() || '체험 사용자';
  const defaultRequesterUid = ctx?.requesterUid ?? EXPERIENCE_DEMO_USER_UID;
  const s = read();
  let nextId = s.rows.reduce((m, r) => Math.max(m, r.purchaseId), 710000) + 1;
  for (const f of forms) {
    const siteId = Number(f.siteId) || EXPERIENCE_DEMO_SITE_ID;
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
    const purchaseId = nextId++;
    const mat = hasMaterialId ? getMaterialById(resolvedMaterialId) : null;
    const resolvedUnit =
      f.unit?.trim() || String(mat?.unit ?? '').trim() || '개';
    // 자동구매요청: 요청자는 원요청자 유지, 상태처리자만 체험 사용자
    const isAutoPurchaseRequest = String(f.comment ?? '').includes('[자동요청]');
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

    let row: PurchaseExperienceRow = {
      purchaseId,
      requestDate: now().slice(0, 10),
      dueDate: '',
      product: pipe || f.productName,
      amount: '0',
      requestTeam: f.requestTeam ?? '체험팀',
      requester: f.requester?.trim() || defaultRequester,
      requesterUid:
        f.requesterUid ??
        experienceRequesterUidForName(f.requester?.trim() || defaultRequester),
      lastHistoryDate: '',
      status: shouldAutoReject ? '반려' : '요청',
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
    const synced = withSyncedPurchaseAmount(row);
    s.rows.push(synced);
    s.details[purchaseId] = {
      purchaseId,
      requestDate: synced.requestDate,
      dueDate: '',
      status: shouldAutoReject ? '반려' : synced.status,
      quantity: String(synced.quantity),
      amount: synced.amount,
      requestTeam: synced.requestTeam,
      requester: synced.requester,
      userName: synced.requester,
      destination: '',
      vendors: synced.vendors,
      description: f.description ?? '',
      category1: row.category1,
      category2: row.category2,
      category3: row.category3,
      materialId: resolvedMaterialId,
      materialTypeId: row.materialTypeId,
      supplyTypeId: row.supplyTypeId,
      productName,
      requesterUid: synced.requesterUid ?? EXPERIENCE_DEMO_USER_UID,
      lastHistoryDate: synced.lastHistoryDate,
    };
    write(s);
    appendPurchaseHistory(purchaseId, {
      createdAt: now(),
      // 자동요청: 요청자≠처리자 — 처리자는 지급 완료한 체험 사용자
      changer: isAutoPurchaseRequest ? '체험 사용자' : synced.requester,
      status: shouldAutoReject ? '반려' : synced.status,
      comment: shouldAutoReject
        ? AUTO_REJECT_COMMENT
        : (f.comment ?? f.description ?? ''),
    });
    if (shouldAutoReject) {
      addExperienceNotification({
        requestType: '2',
        requestId: purchaseId,
        status: '5',
      });
    }
  }
};

export const setPurchaseProduct = (id: number, materialId: number | null) => {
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
  const i = s.rows.findIndex((r) => r.purchaseId === id);
  if (i >= 0) {
    s.rows[i] = withSyncedPurchaseAmount({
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
  if (!s.details[id]) s.details[id] = getPurchaseDetail(id)!;
  s.details[id] = {
    ...s.details[id],
    materialId: materialId ?? s.details[id].materialId,
    status: '요청',
    ...(mat && cls
      ? {
          category1: mat.category1,
          category2: mat.category2,
          category3: mat.category3,
          productName: mat.productName,
          materialTypeId: cls.materialTypeId,
          supplyTypeId: cls.supplyTypeId,
        }
      : {}),
    ...(i >= 0
      ? {
          quantity: String(s.rows[i].quantity),
          amount: String(s.rows[i].amount),
        }
      : {}),
  };
  write(s);
};

export const syncPurchaseRequestsForCatalogMaterial = (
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
    const pid = s.rows[i].purchaseId;
    const mid = s.rows[i].materialId ?? s.details[pid]?.materialId;
    if (mid !== materialId) continue;
    const wasPending = isExperiencePendingRequestStatus(s.rows[i].status);
    s.rows[i] = withSyncedPurchaseAmount({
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
      s.history[pid] = [
        ...(s.history[pid] ?? []),
        {
          createdAt: ts,
          changer,
          status: '반려',
          comment: AUTO_REJECT_COMMENT,
        },
      ];
      rejectedIds.push(pid);
    }
    if (s.details[pid]) {
      s.details[pid] = {
        ...s.details[pid],
        materialTypeId: cls.materialTypeId,
        supplyTypeId: cls.supplyTypeId,
        category1: mat.category1,
        category2: mat.category2,
        category3: mat.category3,
        productName: mat.productName,
        materialId,
        quantity: String(s.rows[i].quantity),
        amount: String(s.rows[i].amount),
        ...(shouldAutoReject && wasPending ? { status: '반려' } : {}),
      };
    }
  }
  if (changed) write(s);
  for (const requestId of rejectedIds) {
    addExperienceNotification({
      requestType: '2',
      requestId,
      status: '5',
    });
  }
};
