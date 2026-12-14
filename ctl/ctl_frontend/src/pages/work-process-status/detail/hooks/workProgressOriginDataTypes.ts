/**
 * @file 원본 데이터 비교 — API 응답 타입 별칭
 * @description GET /api/progress/{id}/detail → originDataComparisons 매핑
 * @see CompareOriginData.tsx — 탭별 렌더링
 */
import {
  GetProgressIdDetailFormOriginDataComparisons,
  GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems,
  GetProgressIdDetailFormOriginDataComparisonsInvDrMaterialLines,
} from '../../../../interfaces/업무진행현황';

/** 비교 행 공통 (header / material line / blPl / part) */
export type WorkProgressOriginDataComparisonItem =
  GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems;

export type WorkProgressOriginDataComparisons =
  GetProgressIdDetailFormOriginDataComparisons;

export type WorkProgressOriginDataMaterialLine =
  GetProgressIdDetailFormOriginDataComparisonsInvDrMaterialLines;

/** 비교 행 배열 정규화 (blPlItems·partItems·materialLines.items) */
export const asOriginDataComparisonItems = (
  items?: WorkProgressOriginDataComparisonItem[],
): WorkProgressOriginDataComparisonItem[] => items ?? [];
