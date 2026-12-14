/** callManager status/recentEvents → 앱 통화 상태 변환·배치 축약 */

export const CALL_POLL_INTERVAL_MS = 2000;

/**
 * 다회선 CID 팬아웃 번호 축약 허용 시간(ms).
 * 동일 발신번호라도 이 간격보다 벌어지면 별도 통화(새 아이콘)로 본다.
 */
export const PHONE_COLLAPSE_WINDOW_MS = 3000;

/** 동일 callId 배치 내 유지 우선순위(클수록 유지). 부재중/종료 등 최종 상태가 대기보다 우선. */
const CALL_STATUS_PRIORITY: Record<string, number> = {
  RECEIVE_END: 100,
  SEND_END: 100,
  RECEIVE_MISS: 90,
  SEND_MISS: 90,
  ON_CALL: 70,
  RECEIVE_ING: 60,
  SEND_ING: 60,
  RECEIVE_WAITING: 40,
  SEND_WAITING: 40,
  UNKNOWN: 0,
};

/**
 * 다회선 CID 팬아웃(동일 발신·서로 다른 callId) UI 축약용.
 * 실제 통화중/대기가 407 부재중(phantom)보다 우선 — callId 축약(MISS>WAITING)과 반대.
 */
const PHONE_COLLAPSE_PRIORITY: Record<string, number> = {
  RECEIVE_END: 100,
  SEND_END: 100,
  RECEIVE_ING: 80,
  SEND_ING: 80,
  ON_CALL: 70,
  RECEIVE_WAITING: 60,
  SEND_WAITING: 60,
  RECEIVE_MISS: 20,
  SEND_MISS: 20,
  UNKNOWN: 0,
};

const ACTIVE_FOR_PHONE_MERGE = new Set([
  'RECEIVE_WAITING',
  'RECEIVE_ING',
  'SEND_WAITING',
  'SEND_ING',
  'ON_CALL',
]);

const MISS_STATUSES = new Set(['RECEIVE_MISS', 'SEND_MISS']);

export type ProcessedCallEvent = {
  eventId: string;
  phoneNumber: string;
  callStatus: string;
  franchiseId: number | null;
  franchisePhoneNumber?: string;
  /** 이벤트 발생 시각(ms). 번호 축약 윈도우의 클러스터 시작 */
  eventAt?: number;
  /** 동일 번호 클러스터 최신 시각(ms). 없으면 eventAt */
  eventAtMax?: number;
};

type EventAtRange = { eventAt?: number; eventAtMax?: number };

/** callId(DBID)에 묻힌 yyMMddHHmmss[fff…] → 로컬 Date ms */
export function eventAtFromCallId(callId: string): number | undefined {
  const digits = String(callId ?? '').replace(/\D/g, '');
  if (digits.length < 12) return undefined;
  const yy = Number(digits.slice(0, 2));
  const MM = Number(digits.slice(2, 4));
  const dd = Number(digits.slice(4, 6));
  const HH = Number(digits.slice(6, 8));
  const mm = Number(digits.slice(8, 10));
  const ss = Number(digits.slice(10, 12));
  const ms = digits.length >= 15 ? Number(digits.slice(12, 15)) : 0;
  if ([yy, MM, dd, HH, mm, ss, ms].some((n) => Number.isNaN(n)))
    return undefined;
  if (MM < 1 || MM > 12 || dd < 1 || dd > 31) return undefined;
  return new Date(2000 + yy, MM - 1, dd, HH, mm, ss, ms).getTime();
}

/** timestamp → callId DBID → Date.now() 순으로 발생 시각 결정 */
export function resolveEventAt(event: {
  callId?: string;
  timestamp?: string | number | Date;
}): number {
  if (event.timestamp != null) {
    const t =
      typeof event.timestamp === 'number'
        ? event.timestamp
        : new Date(event.timestamp).getTime();
    if (!Number.isNaN(t)) return t;
  }
  const fromId = eventAtFromCallId(event.callId ?? '');
  if (fromId != null) return fromId;
  return Date.now();
}

/** 두 구간이 겹치거나 끝-끝 간격이 PHONE_COLLAPSE_WINDOW_MS 이하면 동일 통화로 본다 */
export function isWithinPhoneCollapseWindow(
  a: EventAtRange & { eventId?: string },
  b: EventAtRange & { eventId?: string },
): boolean {
  // BE 응답 등 eventAt 누락 시 callId(DBID)로 복원 — 없으면 합침 불가
  const aMin = a.eventAt ?? eventAtFromCallId(String(a.eventId ?? ''));
  const bMin = b.eventAt ?? eventAtFromCallId(String(b.eventId ?? ''));
  if (aMin == null || bMin == null) return false;
  const aMax = a.eventAtMax ?? aMin;
  const bMax = b.eventAtMax ?? bMin;
  if (aMax < bMin) return bMin - aMax <= PHONE_COLLAPSE_WINDOW_MS;
  if (bMax < aMin) return aMin - bMax <= PHONE_COLLAPSE_WINDOW_MS;
  return true;
}

/** 번호 축약 시 클러스터 시간 구간 확장 */
export function mergeEventAtRange(
  existing: EventAtRange,
  incomingAt?: number,
): EventAtRange {
  if (incomingAt == null) {
    return { eventAt: existing.eventAt, eventAtMax: existing.eventAtMax };
  }
  if (existing.eventAt == null) {
    return { eventAt: incomingAt, eventAtMax: incomingAt };
  }
  const min = Math.min(existing.eventAt, incomingAt);
  const max = Math.max(existing.eventAtMax ?? existing.eventAt, incomingAt);
  return { eventAt: min, eventAtMax: max };
}

/** callManager status 문자열 → 백엔드 call_status */
export function mapCallManagerStatus(
  status: string,
  mode?: number,
): string | undefined {
  if (mode) {
    if (mode === 2 && status === 'ended') return 'RECEIVE_END';
    if (mode === 1 && status === 'ended') return 'SEND_END';
    return undefined;
  }

  const table: Record<string, string> = {
    'incoming-ringing': 'RECEIVE_WAITING',
    'incoming-connected': 'RECEIVE_ING',
    'outgoing-dialing': 'SEND_WAITING',
    'outgoing-connected': 'SEND_ING',
    busy: 'ON_CALL',
    unknown: 'UNKNOWN',
    'incoming-missed': 'RECEIVE_MISS',
    'outgoing-missed': 'SEND_MISS',
    // CallFailed(407) activeCalls 상태 — 수신 부재중으로 표시
    failed: 'RECEIVE_MISS',
  };
  return table[status];
}

/** 통화 상태 우선순위 (테스트·UI merge 공용) */
export function statusPriority(callStatus: string): number {
  return CALL_STATUS_PRIORITY[callStatus] ?? 0;
}

/** 동일 발신번호 팬아웃 축약 우선순위 (통화중 > 부재중) */
export function phoneCollapsePriority(callStatus: string): number {
  return PHONE_COLLAPSE_PRIORITY[callStatus] ?? 0;
}

/** 목록에 이미 있는 활성/부재중 슬롯에 다른 callId(다회선)를 합칠지 */
export function shouldMergeCallByPhoneNumber(
  existingStatus: string,
  incomingStatus: string,
): boolean {
  if (ACTIVE_FOR_PHONE_MERGE.has(existingStatus)) return true;
  if (
    MISS_STATUSES.has(existingStatus) &&
    (ACTIVE_FOR_PHONE_MERGE.has(incomingStatus) ||
      MISS_STATUSES.has(incomingStatus))
  ) {
    return true;
  }
  // END 등 종료 건은 유지하고, 이후 동일 번호 신규 수신은 새 카드
  return false;
}

const SUPPLEMENTABLE_STATUSES = new Set([
  'RECEIVE_WAITING',
  'SEND_WAITING',
  'RECEIVE_ING',
  'SEND_ING',
  'RECEIVE_MISS',
  'SEND_MISS',
]);

/** KT 인터넷전화(070…) 여부. 빈 번호는 false. callManager MainExternalPhoneSelector와 동일 */
export function isInternetPhone070(phone?: string | null): boolean {
  const digits = String(phone ?? '').replace(/\D/g, '');
  return digits.length >= 3 && digits.startsWith('070');
}

/** recentEvents 1건 → POST payload 항목 */
export function rawEventToProcessed(
  event: {
    callId: string;
    caller?: string;
    callee?: string;
    status: string;
    timestamp?: string | number | Date;
    additionalData?: { mode?: number };
  },
  franchiseId: number | null,
): ProcessedCallEvent | null {
  // 070 회선(다회선 팬아웃 leg)은 UI·POST 모두 무시 — 가맹점 번호는 non-070 KT 회선만
  if (isInternetPhone070(event.callee)) return null;

  const callStatus = event?.additionalData?.mode
    ? mapCallManagerStatus(event.status, event.additionalData.mode)
    : mapCallManagerStatus(event.status);

  if (!callStatus || callStatus === 'UNKNOWN') return null;

  const eventAt = resolveEventAt(event);
  return {
    eventId: event.callId,
    phoneNumber: event.caller ?? '',
    callStatus,
    franchiseId,
    franchisePhoneNumber: event.callee,
    eventAt,
    eventAtMax: eventAt,
  };
}

/** 동일 callId는 최종 상태(부재중/종료) 우선으로 1건만 유지 */
export function collapseRecentEventsByCallId(
  events: ProcessedCallEvent[],
): ProcessedCallEvent[] {
  const byCallId = new Map<string, ProcessedCallEvent>();

  for (const item of events) {
    const prev = byCallId.get(item.eventId);
    if (
      !prev ||
      statusPriority(item.callStatus) >= statusPriority(prev.callStatus)
    ) {
      byCallId.set(item.eventId, item);
    }
  }

  return Array.from(byCallId.values());
}

/**
 * 다회선 CID 팬아웃: 동일 발신번호는 UI·POST 1건.
 * 빈 번호는 callId 단위로 그대로 둔다.
 * 발생 시각이 PHONE_COLLAPSE_WINDOW_MS 넘게 벌어지면 별도 통화로 유지.
 */
export function collapseRecentEventsByPhoneNumber(
  events: ProcessedCallEvent[],
): ProcessedCallEvent[] {
  const collapsed: ProcessedCallEvent[] = [];
  const withoutPhone: ProcessedCallEvent[] = [];

  for (const item of events) {
    const phone = (item.phoneNumber ?? '').trim();
    if (!phone) {
      withoutPhone.push(item);
      continue;
    }
    const idx = collapsed.findIndex(
      (prev) =>
        (prev.phoneNumber ?? '').trim() === phone &&
        isWithinPhoneCollapseWindow(prev, item),
    );
    if (idx < 0) {
      collapsed.push(item);
      continue;
    }
    const prev = collapsed[idx];
    const range = mergeEventAtRange(
      mergeEventAtRange(prev, item.eventAt),
      item.eventAtMax,
    );
    if (
      phoneCollapsePriority(item.callStatus) >
      phoneCollapsePriority(prev.callStatus)
    ) {
      collapsed[idx] = { ...item, ...range };
    } else {
      collapsed[idx] = { ...prev, ...range };
    }
  }

  return [...collapsed, ...withoutPhone];
}

/**
 * 폴링 activeCalls로 누락·상태 전환 보완.
 * - 신규 ringing/connected: 목록에 없으면 추가
 * - 이미 목록에 있어도 WAITING→ING 등 우선순위 상승이면 업그레이드 이벤트 추가
 */
export function supplementFromActiveCalls(
  processed: ProcessedCallEvent[],
  activeCalls:
    | Array<{
        callId: string;
        caller?: string;
        callee?: string;
        status: string;
        additionalData?: { mode?: number };
      }>
    | undefined,
  franchiseId: number | null,
  knownEventIds?: Set<string>,
  knownStatuses?: Map<string, string>,
): ProcessedCallEvent[] {
  if (!activeCalls?.length) return processed;

  const next = [...processed];
  const extra: ProcessedCallEvent[] = [];
  const inBatch = new Set(next.map((p) => p.eventId));

  for (const call of activeCalls) {
    if (!call?.callId) continue;
    const mapped = rawEventToProcessed(call, franchiseId);
    if (!mapped || !SUPPLEMENTABLE_STATUSES.has(mapped.callStatus)) continue;

    const batchIdx = next.findIndex((p) => p.eventId === call.callId);
    if (batchIdx >= 0) {
      // 같은 배치 raw보다 active 상태가 높으면 교체 (ringing+connected 동시)
      if (
        statusPriority(mapped.callStatus) >
        statusPriority(next[batchIdx].callStatus)
      ) {
        next[batchIdx] = mapped;
      }
      continue;
    }

    if (knownEventIds?.has(call.callId)) {
      const prevStatus = knownStatuses?.get(call.callId);
      // 상태 맵 없으면 기존 정책 유지(이미 표시된 통화 재보충 금지)
      if (
        prevStatus != null &&
        statusPriority(mapped.callStatus) > statusPriority(prevStatus)
      ) {
        extra.push(mapped);
      }
      continue;
    }

    if (!inBatch.has(call.callId)) {
      extra.push(mapped);
      inBatch.add(call.callId);
    }
  }

  return extra.length ? [...next, ...extra] : next;
}

/** 목록에서 동일 callId 또는 다회선 동일 발신번호 슬롯 인덱스 */
export function findCallListMergeIndex(
  list: any[],
  p: ProcessedCallEvent,
): number {
  const byId = list.findIndex((item) => item.eventId === p.eventId);
  if (byId >= 0) return byId;

  const phone = (p.phoneNumber ?? '').trim();
  if (!phone) return -1;

  return list.findIndex((item) => {
    if ((item.phoneNumber ?? '').trim() !== phone) return false;
    if (
      !shouldMergeCallByPhoneNumber(String(item.callStatus ?? ''), p.callStatus)
    ) {
      return false;
    }
    // 3초 초과 동일 번호는 팬아웃이 아닌 다음 통화 → 합치지 않음
    return isWithinPhoneCollapseWindow(item, p);
  });
}

/** BE 왕복 전 UI에 즉시 반영. 신규·상태 갱신은 맨 앞으로 승격. */
export function mergeProcessedIntoCallList(
  prev: any[],
  processed: ProcessedCallEvent[],
  opts: { franchiseId: number | null; franchiseName: string },
): any[] {
  if (!processed.length) return prev;

  let next = [...prev];

  for (const p of processed) {
    const idx = findCallListMergeIndex(next, p);
    if (idx >= 0) {
      const prevStatus = next[idx]?.callStatus ?? '';
      const sameCallId = next[idx]?.eventId === p.eventId;
      // 동일 callId: 최종상태 우선 / 다회선 번호 합침: 통화중 > 부재중
      const incomingPri = sameCallId
        ? statusPriority(p.callStatus)
        : phoneCollapsePriority(p.callStatus);
      const prevPri = sameCallId
        ? statusPriority(prevStatus)
        : phoneCollapsePriority(prevStatus);

      // 팬아웃 부재중은 활성 카드보다 약하면 버림
      if (incomingPri < prevPri) continue;
      if (incomingPri === prevPri && !sameCallId) continue;

      const range = mergeEventAtRange(
        mergeEventAtRange(next[idx], p.eventAt),
        p.eventAtMax,
      );
      const updated = {
        ...next[idx],
        eventId:
          !sameCallId && incomingPri > prevPri ? p.eventId : next[idx].eventId,
        callStatus: p.callStatus,
        phoneNumber: next[idx]?.phoneNumber || p.phoneNumber,
        franchiseId:
          next[idx]?.franchiseId ?? p.franchiseId ?? opts.franchiseId,
        franchiseTxt:
          (typeof next[idx]?.franchiseTxt === 'string' &&
          next[idx].franchiseTxt.trim()
            ? next[idx].franchiseTxt
            : '') ||
          opts.franchiseName ||
          '',
        franchisePhoneNumber:
          p.franchisePhoneNumber ?? next[idx]?.franchisePhoneNumber,
        ...range,
      };
      // 갱신된 통화도 맨 앞(최신)으로
      next.splice(idx, 1);
      next.unshift(updated);
    } else {
      next.unshift({
        eventId: p.eventId,
        phoneNumber: p.phoneNumber,
        callStatus: p.callStatus,
        franchiseId: p.franchiseId ?? opts.franchiseId,
        franchiseTxt: opts.franchiseName || '',
        franchisePhoneNumber: p.franchisePhoneNumber,
        // null = BE 고객 조회 전(조회중). [] = 조회 완료·미등록. stub에 []를 넣으면 착신 직후 「미등록」으로 오인됨.
        phoneNumberInfo: null,
        status: 0,
        eventAt: p.eventAt,
        eventAtMax: p.eventAtMax ?? p.eventAt,
      });
    }
  }

  // 동시 팬아웃(eligible) 중복은 phone 단위로 정리하되,
  // 종료(END) 같은 비-eligible 항목은 허용한다.
  return dedupeCallListByPhoneNumber(next);
}

/** phoneNumberInfo null/undefined = POST 응답 전 조회중 */
export function isCustomerLookupPending(phoneNumberInfo: unknown): boolean {
  return phoneNumberInfo == null;
}

/** CID phonebar 고객명 라벨 — 조회중 / 미등록 / 이름 / 다중등록 */
export function formatCidCustomerLabel(phoneNumberInfo: unknown): string {
  if (isCustomerLookupPending(phoneNumberInfo)) {
    return '조회중';
  }
  if (!Array.isArray(phoneNumberInfo) || phoneNumberInfo.length === 0) {
    return '미등록';
  }
  if (phoneNumberInfo.length === 1) {
    const info = phoneNumberInfo[0] as {
      customerInfo?: { customerAlias?: string; name?: string };
    };
    return (
      info?.customerInfo?.customerAlias || info?.customerInfo?.name || '미등록'
    );
  }
  return '다중등록';
}

/**
 * list 안에 이미 남아있는 다회선 phantom 중복을 정리한다.
 * - `phoneNumber`가 비어있으면 제외(그대로 유지)
 * - 같은 `phoneNumber`가 여러 개면, 발생 시각이 윈도우 안인 것만
 *   phoneCollapsePriority가 더 높은 1건으로 축약
 * - 윈도우 밖(다음 통화)은 별도 카드로 유지
 * - 우선순위가 같으면(동일 status) "앞에 있던 항목"을 유지
 */
export function dedupeCallListByPhoneNumber(list: any[]): any[] {
  const DEDUPE_ELIGIBLE_STATUSES = new Set([
    // 현재 진행/대기/부재중(phantom leg로 중복될 수 있는 구간)
    'RECEIVE_WAITING',
    'SEND_WAITING',
    'RECEIVE_ING',
    'SEND_ING',
    'ON_CALL',
    'RECEIVE_MISS',
    'SEND_MISS',
  ]);

  const result: any[] = [];

  for (const item of list) {
    const phone = String(item?.phoneNumber ?? '').trim();
    const callStatus = String(item?.callStatus ?? '');
    if (!phone || !DEDUPE_ELIGIBLE_STATUSES.has(callStatus)) {
      result.push(item);
      continue;
    }

    const idx = result.findIndex((prev) => {
      if (String(prev?.phoneNumber ?? '').trim() !== phone) return false;
      const prevStatus = String(prev?.callStatus ?? '');
      if (!DEDUPE_ELIGIBLE_STATUSES.has(prevStatus)) return false;
      return isWithinPhoneCollapseWindow(prev, item);
    });

    if (idx < 0) {
      result.push(item);
      continue;
    }

    const prev = result[idx];
    const range = mergeEventAtRange(
      mergeEventAtRange(prev, item?.eventAt),
      item?.eventAtMax,
    );
    const prevPri = phoneCollapsePriority(String(prev?.callStatus ?? ''));
    const pri = phoneCollapsePriority(callStatus);
    if (pri > prevPri) {
      result[idx] = { ...item, ...range };
    } else {
      result[idx] = { ...prev, ...range };
    }
  }

  return result;
}

/**
 * 목록에 없는 통화·상태가 바뀐 통화만 BE POST (동일 ING 반복 방지).
 * 고객 조회가 아직(null)이면 동일 status여도 재POST — 첫 조회 실패 고착 방지.
 */
export function filterProcessedNeedingPost(
  processed: ProcessedCallEvent[],
  knownStatuses: Map<string, string>,
  listItems?: Array<{ eventId?: string; phoneNumberInfo?: unknown }>,
): ProcessedCallEvent[] {
  return processed.filter((p) => {
    const prev = knownStatuses.get(p.eventId);
    if (!prev || prev !== p.callStatus) {
      return true;
    }
    if (!listItems?.length) {
      return false;
    }
    const item = listItems.find(
      (row) => String(row?.eventId ?? '') === String(p.eventId),
    );
    return item != null && isCustomerLookupPending(item.phoneNumberInfo);
  });
}

/** 개발·재현 시 poll 배치·404-only 경로 확인용 */
export function logCallPollDebug(
  label: string,
  payload: {
    recentEvents?: Array<{ callId?: string; status?: string }>;
    activeCalls?: Array<{ callId?: string; status?: string }>;
    processed?: ProcessedCallEvent[];
  },
): void {
  if (process.env.NODE_ENV === 'production') return;
  if (process.env.REACT_APP_CALL_DEBUG !== 'true') return;

  const recent = payload.recentEvents ?? [];
  const busyOnly = recent.filter((e) => e.status === 'busy');
  console.info(`[call-poll] ${label}`, {
    recentCount: recent.length,
    busyOnly: busyOnly.map((e) => ({
      callId: e.callId,
      status: e.status,
    })),
    activeRinging: (payload.activeCalls ?? []).filter(
      (c) => c.status === 'incoming-ringing',
    ),
    processed: payload.processed?.map((p) => ({
      callId: p.eventId,
      callStatus: p.callStatus,
    })),
  });
}
