import {
  asOriginDataComparisonItems,
  WorkProgressOriginDataComparisonItem,
  WorkProgressOriginDataComparisons,
} from './workProgressOriginDataTypes';
import {
  toPrevalidationComparisonItems,
  WorkProgressDeclarationPrevalidation,
} from './workProgressDeclarationPrevalidationTypes';
import {
  toRecentDeclarationComparisonItems,
  WorkProgressRecentDeclarationMatches,
} from './workProgressRecentDeclarationTypes';

const appendMismatchLabel = (labels: string[], label?: string | null) => {
  const trimmed = label?.trim();
  if (!trimmed) {
    return;
  }
  labels.push(trimmed);
};

const collectTableMismatchLabels = (
  labels: string[],
  items?: WorkProgressOriginDataComparisonItem[],
) => {
  for (const item of items ?? []) {
    if (item.matched === false) {
      appendMismatchLabel(labels, item.fieldLabel);
    }
  }
};

/** 원본 데이터 비교 탭 + 최근 수입 신고 + 사전검증에서 불일치 항목명 수집 */
export const collectOriginDataMismatchLabels = (
  data?: WorkProgressOriginDataComparisons,
  recentDeclarationMatches?: WorkProgressRecentDeclarationMatches,
  declarationPrevalidation?: WorkProgressDeclarationPrevalidation | null,
): string[] => {
  const labels: string[] = [];

  if (data) {
    collectTableMismatchLabels(labels, data.invDr?.headerItems);
    for (const materialLine of data.invDr?.materialLines ?? []) {
      collectTableMismatchLabels(
        labels,
        asOriginDataComparisonItems(materialLine.items),
      );
    }

    collectTableMismatchLabels(
      labels,
      asOriginDataComparisonItems(data.blPlItems),
    );

    if (data.invInternalSummary?.matched === false) {
      appendMismatchLabel(
        labels,
        data.invInternalSummary.title ?? '각 라인 금액 합 = Invoice Total',
      );
    }

    collectTableMismatchLabels(
      labels,
      asOriginDataComparisonItems(data.partItems),
    );
  }

  // Part 탭 — 최근 수입 신고 규격1·단가·파트마스터 세번 불일치
  for (const matchItem of recentDeclarationMatches?.items ?? []) {
    collectTableMismatchLabels(
      labels,
      toRecentDeclarationComparisonItems(matchItem),
    );
  }

  // 신고서 사전검증 — null 이 아닐 때만
  if (declarationPrevalidation) {
    collectTableMismatchLabels(
      labels,
      toPrevalidationComparisonItems(declarationPrevalidation.commonFields),
    );
    for (const line of declarationPrevalidation.lines ?? []) {
      collectTableMismatchLabels(
        labels,
        toPrevalidationComparisonItems(line.fields),
      );
      for (const row of line.rows ?? []) {
        collectTableMismatchLabels(
          labels,
          toPrevalidationComparisonItems(row.fields),
        );
      }
    }
  }

  return labels;
};
