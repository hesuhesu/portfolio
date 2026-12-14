/**
 * @file 원본 데이터 비교 — flat 행 클라이언트 그룹핑
 * @description 서버 flat 배열을 동일 단위(품번 쌍·fieldKey)로만 묶어 UI 표시
 * @see CompareOriginData.tsx
 */
import type { WorkProgressOriginDataComparisonItem } from './workProgressOriginDataTypes';

export interface OriginDataComparisonItemGroup {
  groupKey: string;
  groupLabel: string;
  items: WorkProgressOriginDataComparisonItem[];
}

const resolveFieldKey = (item: WorkProgressOriginDataComparisonItem) =>
  item.fieldKey?.trim() || item.fieldLabel?.trim() || 'unknown';

const resolveGroupLabel = (
  items: WorkProgressOriginDataComparisonItem[],
  fallbackIndex: number,
) => items[0]?.fieldLabel?.trim() || `그룹 ${fallbackIndex + 1}`;

/** fieldKey가 동일한 행만 한 그룹 — B/L ↔ P/L */
export const groupOriginDataItemsByFieldKey = (
  items: WorkProgressOriginDataComparisonItem[],
): OriginDataComparisonItemGroup[] => {
  const groupMap = new Map<string, WorkProgressOriginDataComparisonItem[]>();
  const order: string[] = [];

  items.forEach((item) => {
    const key = resolveFieldKey(item);
    if (!groupMap.has(key)) {
      groupMap.set(key, []);
      order.push(key);
    }
    groupMap.get(key)!.push(item);
  });

  return order.map((key, index) => {
    const groupItems = groupMap.get(key) ?? [];
    return {
      groupKey: key,
      groupLabel: resolveGroupLabel(groupItems, index),
      items: groupItems,
    };
  });
};

/**
 * Part 검증 — 서버 순서 기준 hs_code + new_hs 쌍만 동일 품번 그룹
 * (쌍이 깨진 행은 단독 그룹)
 */
export const groupPartOriginDataItems = (
  items: WorkProgressOriginDataComparisonItem[],
): OriginDataComparisonItemGroup[] => {
  const groups: OriginDataComparisonItemGroup[] = [];
  let index = 0;

  while (index < items.length) {
    const current = items[index];
    const next = items[index + 1];

    if (
      current.fieldKey === 'hs_code' &&
      next?.fieldKey === 'new_hs'
    ) {
      groups.push({
        groupKey: `part-pair-${groups.length}`,
        groupLabel: `품번 ${groups.length + 1}`,
        items: [current, next],
      });
      index += 2;
      continue;
    }

    groups.push({
      groupKey: `part-single-${groups.length}-${resolveFieldKey(current)}`,
      groupLabel: current.fieldLabel?.trim() || `품번 ${groups.length + 1}`,
      items: [current],
    });
    index += 1;
  }

  return groups;
};

/** 그룹 제목 노출 — 단일 그룹·단일 행이면 생략 */
export const shouldShowOriginDataGroupLabel = (
  groups: OriginDataComparisonItemGroup[],
) => !(groups.length === 1 && groups[0]?.items.length === 1);
