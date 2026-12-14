/**
 * @file 최근 수입 신고 매칭 — API 타입 별칭·표시 변환
 * @description GET /api/progress/{id}/detail → recentDeclarationMatches
 * @see CompareOriginData.tsx — Part 검증 탭
 */
import {
  GetProgressIdDetailFormRecentDeclarationMatches,
  GetProgressIdDetailFormRecentDeclarationMatchesHsCodeCompare,
  GetProgressIdDetailFormRecentDeclarationMatchesItems,
  GetProgressIdDetailFormRecentDeclarationMatchesNumericCompare,
} from '../../../../interfaces/업무진행현황';
import { WorkProgressOriginDataComparisonItem } from './workProgressOriginDataTypes';

export type WorkProgressRecentDeclarationMatches =
  GetProgressIdDetailFormRecentDeclarationMatches;

export type WorkProgressRecentDeclarationMatchItem =
  GetProgressIdDetailFormRecentDeclarationMatchesItems;

/** 단가·세번 허용 오차 — 차이율 ≤ 이 값이면 결과 일치 */
const COMPARE_TOLERANCE_PERCENT = 10;

/** 라인 그룹 제목 — Line No · 품번 */
export const getRecentDeclarationMatchLineLabel = (
  item: WorkProgressRecentDeclarationMatchItem,
  index: number,
) => {
  const parts = [
    item.lineNo?.trim() ? `Line ${item.lineNo}` : '',
    item.materialNo?.trim() ?? '',
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : `라인 ${index + 1}`;
};

/** 판단 기간 표시 (from ~ to) */
export const formatRecentDeclarationMatchPeriod = (
  fromDate?: string,
  toDate?: string,
) => {
  const from = fromDate?.trim() || '-';
  const to = toDate?.trim() || '-';
  return `${from} ~ ${to}`;
};

/**
 * 단가 일치 여부 — 완전 일치이거나 차이율 ±10% 이내이면 통과
 * exactMatched=false 여도 differencePercent ≤ 10 이면 matched=true
 */
export const isUnitPriceWithinTolerance = (
  unitPrice?: GetProgressIdDetailFormRecentDeclarationMatchesNumericCompare | null,
): boolean => {
  if (!unitPrice) return false;
  if (unitPrice.exactMatched === true) return true;

  const raw = unitPrice.differencePercent?.trim();
  if (!raw) return false;

  const percent = Number.parseFloat(raw.replace(/,/g, ''));
  return Number.isFinite(percent) && percent <= COMPARE_TOLERANCE_PERCENT;
};

/** 세번 정규화 — 공백·기호 제거 후 대문자 */
const normalizeHsCode = (value?: string | null) =>
  (value ?? '').trim().replace(/[\s.\-_/]/g, '').toUpperCase();

/** 두 문자열 Levenshtein 거리 (세번 차이율 계산용) */
const levenshteinDistance = (left: string, right: string) => {
  if (left === right) return 0;
  if (left.length === 0) return right.length;
  if (right.length === 0) return left.length;

  const prev = Array.from({ length: right.length + 1 }, (_, i) => i);
  const curr = new Array<number>(right.length + 1);

  for (let i = 1; i <= left.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j]! + 1,
        curr[j - 1]! + 1,
        prev[j - 1]! + cost,
      );
    }
    for (let j = 0; j <= right.length; j += 1) {
      prev[j] = curr[j]!;
    }
  }

  return prev[right.length]!;
};

/**
 * 세번 일치 여부 — 완전 일치이거나 문자 차이율 ≤ 10% 이면 통과
 * (파트마스터 HS CODE ↔ 신고서 hs_code)
 */
export const isHsCodeWithinTolerance = (
  hsCode?: GetProgressIdDetailFormRecentDeclarationMatchesHsCodeCompare | null,
): boolean => {
  if (!hsCode) return false;
  if (hsCode.exactMatched === true) return true;

  const left = normalizeHsCode(hsCode.partMasterValue);
  const right = normalizeHsCode(hsCode.declarationValue);
  if (!left || !right) return false;
  if (left === right) return true;

  const maxLen = Math.max(left.length, right.length);
  const percent = (levenshteinDistance(left, right) / maxLen) * 100;
  return percent <= COMPARE_TOLERANCE_PERCENT;
};

/**
 * 매칭 라인 → Part 탭 비교 행
 * - 규격1 매칭·단가: Invoice ↔ 수입 신고서
 * - 세번: 파트마스터 HS CODE ↔ 수입 신고서 (규격1=Part number 로 조회)
 * 단가·세번은 차이율 ≤ 10% 이면 결과 일치로 처리
 */
export const toRecentDeclarationComparisonItems = (
  item: WorkProgressRecentDeclarationMatchItem,
): WorkProgressOriginDataComparisonItem[] => {
  const rows: WorkProgressOriginDataComparisonItem[] = [
    {
      fieldKey: 'spec1_match',
      fieldLabel: '규격1 매칭 (Invoice)',
      matched: item.matched,
      leftValue: item.materialNo,
      currentValue: item.materialNo,
      masterFieldLabel: '규격1',
      masterValue: item.matchedSpec1,
    },
  ];

  if (item.unitPrice) {
    rows.push({
      fieldKey: 'unit_price',
      fieldLabel: '단가 (Invoice)',
      matched: isUnitPriceWithinTolerance(item.unitPrice),
      leftValue: item.unitPrice.invoiceValue,
      currentValue: item.unitPrice.invoiceValue,
      masterFieldLabel: '단가',
      masterValue: item.unitPrice.declarationValue,
    });
  }

  // 세번 — 파트마스터 HS CODE 기준, 차이율 ≤ 10% 이면 일치
  if (item.hsCode) {
    rows.push({
      fieldKey: 'hs_code',
      fieldLabel: '세번 (파트마스터)',
      matched: isHsCodeWithinTolerance(item.hsCode),
      leftValue: item.hsCode.partMasterValue,
      currentValue: item.hsCode.partMasterValue,
      masterFieldLabel: '세번',
      masterValue: item.hsCode.declarationValue,
    });
  }

  return rows;
};
