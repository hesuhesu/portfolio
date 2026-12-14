import { formatHomeDday } from '@/page/home/utils/formatHearingAidSummary';
import type { HearingAidDeviceCard } from '@/page/myhearing/interface/myHearingDevices';

/** yyyy-MM-dd → yyyy.MM.dd */
export function formatDeviceDate(
  value: string | null | undefined,
  ready: boolean,
): string {
  if (!ready || !value) {
    return '-';
  }
  const [year, month, day] = value.split('-');
  if (!year || !month || !day) {
    return '-';
  }
  return `${year}.${month}.${day}`;
}

/** 보증 관리 부제 — `만료 D-502 · 2028.11.20까지` */
export function formatWarrantySubtitle(
  expiresAt: string | null | undefined,
  daysUntil: number | null | undefined,
  ready: boolean,
): string {
  if (!ready) {
    return '-';
  }
  if (!expiresAt) {
    return '보증 정보 없음';
  }
  const dateLabel = formatDeviceDate(expiresAt, true);
  const dday = formatHomeDday(daysUntil, false);
  if (daysUntil != null && daysUntil < 0) {
    return `만료 · ${dateLabel}`;
  }
  if (dday === '-') {
    return `${dateLabel}까지`;
  }
  return `만료 ${dday} · ${dateLabel}까지`;
}

/** 수리 / AS 이력 한 줄 */
export function formatRepairSummary(
  device: HearingAidDeviceCard | undefined,
  ready: boolean,
): string {
  if (!ready || !device) {
    return '-';
  }
  if (device.repairCount <= 0) {
    return '이력없음';
  }
  if (device.repairCount === 1 && device.latestRepairDate) {
    return `최근 수리 ${formatDeviceDate(device.latestRepairDate, true)}`;
  }
  return `${device.repairCount.toLocaleString('ko-KR')}회`;
}

/** saleId별 문서함 건수 집계 */
export function buildDocumentCountBySaleId(
  documents: Array<{ saleId: number | null }> | undefined,
): Map<number, number> {
  const map = new Map<number, number>();
  if (!documents?.length) {
    return map;
  }
  for (const document of documents) {
    if (document.saleId != null && document.saleId > 0) {
      map.set(document.saleId, (map.get(document.saleId) ?? 0) + 1);
    }
  }
  return map;
}

/** 보청기 카드 — 판매 ID 기준 문서 건수 */
export function resolveDeviceDocumentCount(
  saleId: number | null | undefined,
  countBySaleId: Map<number, number>,
): number {
  if (saleId != null && saleId > 0) {
    return countBySaleId.get(saleId) ?? 0;
  }
  return 0;
}

/** 문서함 한 줄 — 건수 표시 */
export function formatDocumentSummary(
  documentCount: number | null | undefined,
  ready: boolean,
): string {
  if (!ready) {
    return '-';
  }
  if (documentCount == null || documentCount <= 0) {
    return '등록된 서류 없음';
  }
  return `서류 ${documentCount.toLocaleString('ko-KR')}건`;
}

/** 금액 — `1,179,000원` */
export function formatWonAmount(
  amount: number | null | undefined,
  ready: boolean,
): string {
  if (!ready || amount == null) {
    return '-';
  }
  return `${amount.toLocaleString('ko-KR')}원`;
}

/** 재신청 D-day — 양수만 녹색 표시 */
export function formatReapplyDday(
  daysUntil: number | null | undefined,
  ready: boolean,
): string | null {
  if (!ready || daysUntil == null || daysUntil <= 0) {
    return null;
  }
  return formatHomeDday(daysUntil, false);
}

/** Rt/Lt 헤더 색상 클래스 */
export function resolveDeviceHeaderClass(side: string): 'teal' | 'green' {
  return side === 'Lt' ? 'green' : 'teal';
}

/** Rt/Lt 귀 아이콘 클래스 */
export function resolveEarIconClass(side: string): 'r-ear' | 'l-ear' {
  return side === 'Lt' ? 'l-ear' : 'r-ear';
}
