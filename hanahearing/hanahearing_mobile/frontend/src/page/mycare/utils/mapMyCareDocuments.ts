import type { MyCareDocumentResponse } from '@/api/mycare';
import { formatDeviceDate } from '@/page/myhearing/utils/formatMyHearingDevice';
import type { MyCareDocumentItem } from '../model/mycareDocumentTypes';

const CATEGORY_ICON: Record<
  Exclude<MyCareDocumentItem['category'], never>,
  string
> = {
  contract: 'doc_icon4.svg',
  subsidy: 'doc_icon1.svg',
  warranty: 'doc_icon3.svg',
  receipt: 'doc_icon2.svg',
  report: 'doc_icon5.svg',
};

/** API 문서 → 목록·미리보기 UI 모델 */
export function mapMyCareDocumentResponse(
  document: MyCareDocumentResponse,
  ready: boolean,
): MyCareDocumentItem {
  const subtitleParts = [
    formatDeviceDate(document.registeredDate, ready),
    document.fileOrgName?.trim(),
  ].filter((part) => part && part !== '-');

  return {
    id: document.id,
    title: document.title,
    date: formatDeviceDate(document.registeredDate, ready),
    subtitle: subtitleParts.join(' · ') || '-',
    category: document.category,
    icon: CATEGORY_ICON[document.category] ?? CATEGORY_ICON.subsidy,
    fileUrl: document.fileUrl,
    fileOrgName: document.fileOrgName,
    saleId: document.saleId ?? null,
  };
}

/** API 목록 일괄 변환 */
export function mapMyCareDocumentResponses(
  documents: MyCareDocumentResponse[] | undefined,
  ready: boolean,
): MyCareDocumentItem[] {
  if (!documents?.length) {
    return [];
  }
  return documents.map((document) =>
    mapMyCareDocumentResponse(document, ready),
  );
}

/** 요약 카드 건수 — 로딩 전 `-` */
export function formatMyCareDocumentSummaryCount(
  value: number | undefined,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return value.toLocaleString('ko-KR');
}
