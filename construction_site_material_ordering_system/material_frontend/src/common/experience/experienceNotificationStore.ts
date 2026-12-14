import { useMemo, useSyncExternalStore } from 'react';
import type { GetNotificationListForm } from '../../interface/notification';
import { buildParsedProductPipeFromCategories } from '../../page/desktop/experience-material-register/_local/materialRegisterExperienceStore';
import { getMaterialRequestDetail } from '../../page/desktop/experience-material-request/_local/materialRequestExperienceStore';
import { getPurchaseDetail } from '../../page/desktop/experience-purchase-request/_local/purchaseExperienceStore';
import { EXPERIENCE_DEMO_SITE_ID } from '../../page/desktop/experience-worksite-management/_local/worksiteLocalStore';

const KEY = 'cmos_exp_notifications_v1';

/** 과거 localStorage 저장분 제거 — 체험 알림은 세션 단위(sessionStorage)만 사용 */
try {
  localStorage.removeItem(KEY);
} catch {
  /* noop */
}

type LegacyExperienceNotificationRow = {
  nid?: number;
  type?: 'material-request' | 'purchase-request';
  requestPk?: number;
  status?: '반려' | '요청취소';
  message?: string;
  createdAt?: string;
  readAt?: string | null;
};

type State = { rows: GetNotificationListForm[] };

let version = 0;
const listeners = new Set<() => void>();

const bump = () => {
  version += 1;
  listeners.forEach((l) => l());
};

const subscribe = (onStoreChange: () => void) => {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
};

const getVersion = () => version;

const empty = (): State => ({ rows: [] });

const now = () => new Date().toISOString();

const nextId = (rows: GetNotificationListForm[]) =>
  rows.reduce((m, r) => Math.max(m, Number(r.id ?? 0)), 0) + 1;

const normalizeRow = (row: GetNotificationListForm | LegacyExperienceNotificationRow): GetNotificationListForm => {
  if (
    row &&
    typeof row === 'object' &&
    'requestId' in row &&
    'isRead' in row &&
    'requestType' in row
  ) {
    return row as GetNotificationListForm;
  }

  const legacy = row as LegacyExperienceNotificationRow;
  const requestType = legacy.type === 'purchase-request' ? '2' : '1';

  return {
    id: Number(legacy.nid ?? 0),
    siteId: EXPERIENCE_DEMO_SITE_ID,
    requestType,
    requestId: Number(legacy.requestPk ?? 0),
    createdAt: legacy.createdAt ?? now(),
    product: legacy.message ?? '-',
    status: legacy.status === '반려' ? '5' : '4',
    isRead: legacy.readAt ? 1 : 0,
  };
};

const read = (): State => {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as { rows?: (GetNotificationListForm | LegacyExperienceNotificationRow)[] };
    return { rows: (parsed.rows ?? []).map(normalizeRow) };
  } catch {
    return empty();
  }
};

const write = (s: State) => {
  sessionStorage.setItem(KEY, JSON.stringify(s));
  bump();
};

/**
 * 운영 알림(Notification.xml)과 동일하게 요청의 product(카테고리1|2|3 상세명)를 쓴다.
 * productName(품목명)만 읽으면 상세명이 비거나 목록/운영과 불일치한다.
 */
const resolveProduct = (requestType: string, requestId: number) => {
  if (requestType === '1') {
    const detail = getMaterialRequestDetail(requestId);
    if (!detail) return '-';
    return (
      buildParsedProductPipeFromCategories(
        detail.category1,
        detail.category2,
        detail.category3,
      ) ||
      detail.productName ||
      '-'
    );
  }

  const detail = getPurchaseDetail(requestId);
  if (!detail) return '-';
  return (
    buildParsedProductPipeFromCategories(
      detail.category1,
      detail.category2,
      detail.category3,
    ) ||
    detail.productName ||
    '-'
  );
};

export const addExperienceNotification = (payload: {
  requestType: '1' | '2';
  requestId: number;
  status: '5' | '4';
  siteId?: number;
  product?: string;
  createdAt?: string;
}) => {
  if (!payload.requestId) return false;

  const s = read();
  const createdAt = payload.createdAt ?? now();
  const row: GetNotificationListForm = {
    id: nextId(s.rows),
    siteId: payload.siteId ?? EXPERIENCE_DEMO_SITE_ID,
    requestType: payload.requestType,
    requestId: payload.requestId,
    createdAt,
    product:
      payload.product ?? resolveProduct(payload.requestType, payload.requestId),
    status: payload.status,
    isRead: 0,
  };

  s.rows = [row, ...(s.rows ?? [])].slice(0, 50);
  write(s);
  return true;
};

export const markExperienceNotificationRead = (id: number) => {
  const s = read();
  const i = s.rows.findIndex((r) => Number(r.id) === Number(id));
  if (i < 0) return false;
  s.rows[i] = { ...s.rows[i], isRead: 1 };
  write(s);
  return true;
};

export const clearExperienceNotifications = () => {
  write(empty());
};

export const getExperienceNotificationList = () => read().rows ?? [];

export const useExperienceNotifications = (opts?: { unreadOnly?: boolean }) => {
  const tick = useSyncExternalStore(subscribe, getVersion, getVersion);
  return useMemo(() => {
    // 세션에 잘못 저장된 productName 기반 값이 있어도, 표시 시 상세명(product)으로 재해석
    const rows = (read().rows ?? []).map((r) => ({
      ...r,
      product:
        resolveProduct(String(r.requestType), Number(r.requestId)) ||
        r.product ||
        '-',
    }));
    if (opts?.unreadOnly) {
      return rows.filter((r) => Number(r.isRead) === 0);
    }
    return rows;
  }, [tick, opts?.unreadOnly]);
};
