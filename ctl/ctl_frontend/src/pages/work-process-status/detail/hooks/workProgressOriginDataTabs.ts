/**
 * @file 원본 데이터 비교 탭 노출 조건
 * @description API 응답 유무에 따라 탭 표시 — declarationPrevalidation 은 null 이면 숨김
 * @see CompareOriginData.tsx
 */
import { WorkProgressDeclarationPrevalidation } from './workProgressDeclarationPrevalidationTypes';
import {
  asOriginDataComparisonItems,
  WorkProgressOriginDataComparisons,
} from './workProgressOriginDataTypes';
import { WorkProgressRecentDeclarationMatches } from './workProgressRecentDeclarationTypes';

export type CompareOriginDataTab =
  | 'INV_DR'
  | 'BL_PL'
  | 'INV_INTERNAL'
  | 'PART'
  | 'PREVALIDATION';

export const COMPARE_ORIGIN_DATA_TAB_OPTIONS: {
  id: CompareOriginDataTab;
  label: string;
}[] = [
  { id: 'INV_DR', label: 'INV ↔ DR' },
  { id: 'BL_PL', label: 'B/L ↔ P/L' },
  { id: 'INV_INTERNAL', label: 'INV 내부' },
  { id: 'PART', label: 'Part 검증' },
  { id: 'PREVALIDATION', label: '신고서 사전검증' },
];

/** INV ↔ DR 데이터 존재 여부 */
export const hasInvDrOriginData = (
  data?: WorkProgressOriginDataComparisons,
) => {
  const headerCount = data?.invDr?.headerItems?.length ?? 0;
  const hasMaterialItems = (data?.invDr?.materialLines ?? []).some(
    (line) => asOriginDataComparisonItems(line.items).length > 0,
  );
  return headerCount > 0 || hasMaterialItems;
};

/** B/L ↔ P/L 데이터 존재 여부 */
export const hasBlPlOriginData = (data?: WorkProgressOriginDataComparisons) =>
  asOriginDataComparisonItems(data?.blPlItems).length > 0;

/** INV 내부 — summary 가 null 이면 탭 숨김 */
export const hasInvInternalOriginData = (
  data?: WorkProgressOriginDataComparisons,
) => data?.invInternalSummary != null;

/**
 * Part 검증 — recentDeclarationMatches 또는 partItems
 * (현재 서버 partItems 는 항상 빈 배열)
 */
export const hasPartOriginData = (
  data?: WorkProgressOriginDataComparisons,
  recentDeclarationMatches?: WorkProgressRecentDeclarationMatches,
) => {
  const hasDeclarationMatches =
    (recentDeclarationMatches?.items?.length ?? 0) > 0;
  const hasPartItems = asOriginDataComparisonItems(data?.partItems).length > 0;
  return hasDeclarationMatches || hasPartItems;
};

/** 신고서 사전검증 — API 명세: 없으면 null → 탭 미표시 */
export const hasDeclarationPrevalidationData = (
  declarationPrevalidation?: WorkProgressDeclarationPrevalidation | null,
) => declarationPrevalidation != null;

/** 응답·로딩 상태에 따른 노출 탭 목록 */
export const getVisibleCompareOriginDataTabs = ({
  originDataComparisons,
  recentDeclarationMatches,
  declarationPrevalidation,
  isLoading,
}: {
  originDataComparisons?: WorkProgressOriginDataComparisons;
  recentDeclarationMatches?: WorkProgressRecentDeclarationMatches;
  declarationPrevalidation?: WorkProgressDeclarationPrevalidation | null;
  isLoading?: boolean;
}): { id: CompareOriginDataTab; label: string }[] => {
  // 로딩 중에는 기본 4탭 유지 (사전검증은 null 확정 전 숨김)
  if (isLoading) {
    return COMPARE_ORIGIN_DATA_TAB_OPTIONS.filter(
      (tab) => tab.id !== 'PREVALIDATION',
    );
  }

  return COMPARE_ORIGIN_DATA_TAB_OPTIONS.filter((tab) => {
    switch (tab.id) {
      case 'INV_DR':
        return hasInvDrOriginData(originDataComparisons);
      case 'BL_PL':
        return hasBlPlOriginData(originDataComparisons);
      case 'INV_INTERNAL':
        return hasInvInternalOriginData(originDataComparisons);
      case 'PART':
        return hasPartOriginData(
          originDataComparisons,
          recentDeclarationMatches,
        );
      case 'PREVALIDATION':
        return hasDeclarationPrevalidationData(declarationPrevalidation);
      default:
        return false;
    }
  });
};
