/** 체험 지급/구매 요청 목록 — 요청·반려(0) 위, 그 외(1) 아래 (시드 초기 배치용) */
export const getExperienceRequestStatusGroup = (status: string): 0 | 1 => {
  const s = String(status ?? '').trim();
  return s === '반려' || s === '요청' ? 0 : 1;
};

/** 목록 정렬용 — 마지막 상태 변경(이력) 시각 */
export const getExperienceRequestSortTimeMs = (item: {
  updatedAt?: string | null;
}): number => {
  const raw = item.updatedAt;
  if (!raw) return 0;
  const t = new Date(raw).getTime();
  return Number.isNaN(t) ? 0 : t;
};

/**
 * 목록 기본 정렬: 상태와 무관하게 updatedAt 최신순.
 * → 상태 변경 시(updatedAt=now) 해당 건이 맨 위로 올라감.
 */
export const sortExperienceRequestListItems = <
  T extends { status: string; updatedAt?: string | null },
>(
  items: T[],
): T[] =>
  [...items]
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const timeA = getExperienceRequestSortTimeMs(a.item);
      const timeB = getExperienceRequestSortTimeMs(b.item);
      if (timeA !== timeB) return timeB - timeA;
      return a.index - b.index;
    })
    .map(({ item }) => item);

/**
 * 시드 직후 호출 — 최초 목록만 요청·반려가 위에 보이도록 updatedAt을 맞춤.
 * (이후 사용자 상태 변경은 now()로 덮어써 맨 위로 이동)
 */
export const applyExperienceSeedListSortTimestamps = <
  T extends { status: string; updatedAt?: string },
>(
  rows: T[],
): void => {
  if (!rows.length) return;
  const ordered = [...rows]
    .map((row, index) => ({ row, index }))
    .sort((a, b) => {
      const groupA = getExperienceRequestStatusGroup(a.row.status);
      const groupB = getExperienceRequestStatusGroup(b.row.status);
      if (groupA !== groupB) return groupA - groupB;
      return a.index - b.index;
    });
  const base = Date.now();
  ordered.forEach((entry, orderIndex) => {
    entry.row.updatedAt = new Date(base - orderIndex * 1000).toISOString();
  });
};
