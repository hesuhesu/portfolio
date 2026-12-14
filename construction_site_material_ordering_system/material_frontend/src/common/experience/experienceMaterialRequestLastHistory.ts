/**
 * 운영 MaterialRequest.xml / Purchase.xml — last_history_date 규칙:
 * 동일 materialId + 동일 requester_uid 의 이전 요청 중 request_date 최댓값이
 * 현재 request_date - 7일 이상이면 그 날짜(YYYY-MM-DD), 아니면 빈 값.
 */
export type ExperienceLastHistoryRow = {
  /** materialRequestId 또는 purchaseId */
  requestPk: number;
  materialId?: number | null;
  requesterUid?: number | null;
  requester?: string | null;
  requestDate?: string | null;
};

const ymdToUtcMs = (ymd: string): number => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!m) return NaN;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
};

const addDaysYmd = (ymd: string, days: number): string => {
  const ms = ymdToUtcMs(ymd);
  if (Number.isNaN(ms)) return ymd;
  const d = new Date(ms);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const isSameRequester = (
  a: ExperienceLastHistoryRow,
  b: ExperienceLastHistoryRow,
): boolean => {
  const uidA = Number(a.requesterUid ?? 0);
  const uidB = Number(b.requesterUid ?? 0);
  if (uidA > 0 && uidB > 0) return uidA === uidB;
  const na = String(a.requester ?? '').trim();
  const nb = String(b.requester ?? '').trim();
  return !!na && na === nb;
};

/** 이전 요청 여부 (request_date, request_pk 순) */
const isPriorRequest = (
  prev: ExperienceLastHistoryRow,
  target: ExperienceLastHistoryRow,
): boolean => {
  const pd = String(prev.requestDate ?? '').trim();
  const td = String(target.requestDate ?? '').trim();
  if (!pd || !td) return false;
  if (pd < td) return true;
  if (pd > td) return false;
  return Number(prev.requestPk) < Number(target.requestPk);
};

export const computeExperienceLastHistoryDate = (
  target: ExperienceLastHistoryRow,
  allRows: ExperienceLastHistoryRow[],
): string => {
  const materialId = Number(target.materialId);
  const requestDate = String(target.requestDate ?? '').trim();
  if (!materialId || !requestDate) return '';
  if (!target.requesterUid && !String(target.requester ?? '').trim()) return '';

  const minAllowed = addDaysYmd(requestDate, -7);
  let maxPrevDate: string | null = null;

  for (const prev of allRows) {
    if (Number(prev.requestPk) === Number(target.requestPk)) continue;
    if (Number(prev.materialId) !== materialId) continue;
    if (!isSameRequester(prev, target)) continue;
    if (!isPriorRequest(prev, target)) continue;
    const pd = String(prev.requestDate ?? '').trim();
    if (!pd) continue;
    if (!maxPrevDate || pd > maxPrevDate) maxPrevDate = pd;
  }

  if (!maxPrevDate || maxPrevDate < minAllowed) return '';
  return maxPrevDate;
};

export const toLastHistoryRow = (r: {
  materialRequestId?: number;
  purchaseId?: number;
  materialId?: number | null;
  requesterUid?: number | null;
  requester?: string | null;
  requestDate?: string | null;
}): ExperienceLastHistoryRow => ({
  requestPk: Number(r.materialRequestId ?? r.purchaseId ?? 0),
  materialId: r.materialId,
  requesterUid: r.requesterUid,
  requester: r.requester,
  requestDate: r.requestDate,
});

export const recomputeExperienceLastHistoryDates = <
  T extends { lastHistoryDate?: string } & Record<string, unknown>,
>(
  rows: T[],
  pickPk: (row: T) => number,
): void => {
  const normalized = rows.map((r) =>
    toLastHistoryRow({
      materialRequestId: pickPk(r),
      materialId: r.materialId as number | undefined,
      requesterUid: r.requesterUid as number | null | undefined,
      requester: r.requester as string | undefined,
      requestDate: r.requestDate as string | undefined,
    }),
  );
  for (let i = 0; i < rows.length; i++) {
    rows[i].lastHistoryDate = computeExperienceLastHistoryDate(
      normalized[i],
      normalized,
    );
  }
};

/** @deprecated use recomputeExperienceLastHistoryDates */
export const recomputeExperienceMaterialRequestLastHistoryDates = <
  T extends {
    materialRequestId: number;
    materialId?: number | null;
    requesterUid?: number | null;
    requester?: string | null;
    requestDate?: string | null;
    lastHistoryDate?: string;
  },
>(
  rows: T[],
): void => {
  recomputeExperienceLastHistoryDates(rows, (r) => r.materialRequestId);
};

export const computeExperienceMaterialRequestLastHistoryDate = (
  target: {
    materialRequestId: number;
    materialId?: number | null;
    requesterUid?: number | null;
    requester?: string | null;
    requestDate?: string | null;
  },
  allRows: {
    materialRequestId: number;
    materialId?: number | null;
    requesterUid?: number | null;
    requester?: string | null;
    requestDate?: string | null;
  }[],
): string =>
  computeExperienceLastHistoryDate(
    toLastHistoryRow({ ...target, materialRequestId: target.materialRequestId }),
    allRows.map((r) =>
      toLastHistoryRow({ ...r, materialRequestId: r.materialRequestId }),
    ),
  );
