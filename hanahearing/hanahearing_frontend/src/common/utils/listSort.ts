/** 목록 정렬 방향 — URL·API 공통 */
export type ListSortDir = 'asc' | 'desc';

export type ListSortState = {
  sortBy: string | null;
  sortDir: ListSortDir | null;
};

/** 헤더 클릭: none → asc → desc → none */
export function cycleListSortDir(
  currentBy: string | null | undefined,
  currentDir: ListSortDir | null | undefined,
  nextBy: string,
): ListSortState {
  if (currentBy !== nextBy || !currentDir) {
    return { sortBy: nextBy, sortDir: 'asc' };
  }
  if (currentDir === 'asc') {
    return { sortBy: nextBy, sortDir: 'desc' };
  }
  return { sortBy: null, sortDir: null };
}

export function parseListSortFromSearchParams(
  sp: URLSearchParams,
): ListSortState {
  const sortBy = sp.get('sortBy')?.trim() || null;
  const rawDir = sp.get('sortDir')?.trim()?.toLowerCase();
  const sortDir: ListSortDir | null =
    rawDir === 'asc' || rawDir === 'desc' ? rawDir : null;
  if (!sortBy || !sortDir) {
    return { sortBy: null, sortDir: null };
  }
  return { sortBy, sortDir };
}

/** URLSearchParams에 sort 반영. 해제 시 키 삭제. 정렬 변경 시 pageNo=1 */
export function applyListSortToSearchParams(
  prev: URLSearchParams,
  next: ListSortState,
  options?: { resetPage?: boolean },
): URLSearchParams {
  const p = new URLSearchParams(prev);
  if (next.sortBy && next.sortDir) {
    p.set('sortBy', next.sortBy);
    p.set('sortDir', next.sortDir);
  } else {
    p.delete('sortBy');
    p.delete('sortDir');
  }
  if (options?.resetPage !== false) {
    p.set('pageNo', '1');
    if (p.has('page')) p.set('page', '1');
  }
  return p;
}

type ClientSortOptions = {
  /** 값 변환 (날짜 문자열 등) */
  getValue?: (row: unknown, key: string) => unknown;
};

/**
 * 전량 조회 테이블용 클라이언트 정렬.
 * 서버 페이지네이션이 있는 목록에서는 쓰지 말 것 — sortBy/sortDir를 API로 넘겨 전체 정렬.
 */
function isEmptySortValue(v: unknown): boolean {
  if (v == null) return true;
  if (typeof v === 'string') {
    const t = v.trim();
    return (
      t === '' || t.toLowerCase() === 'null' || t.toLowerCase() === 'undefined'
    );
  }
  return false;
}

/**
 * BE ListSortUtils와 동일 — ASC: 한글(1) → 영문(2) → 숫자(3) → 기타(4)
 */
function scriptGroup(value: string): number {
  const c = value.trim().charAt(0);
  if (!c) return 4;
  if (/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(c)) return 1;
  if (/[A-Za-zＡ-Ｚａ-ｚ]/.test(c)) return 2;
  if (/[0-9０-９]/.test(c)) return 3;
  return 4;
}

function isPureNumber(v: unknown): v is number {
  if (typeof v === 'number') return !Number.isNaN(v);
  if (typeof v !== 'string') return false;
  const t = v.trim();
  if (!t) return false;
  // 문자 섞인 상품명 등은 문자열 경로 (문자권 그룹)로
  if (!/^-?\d+(\.\d+)?$/.test(t)) return false;
  return !Number.isNaN(Number(t));
}

export function clientSortRows<T>(
  rows: T[],
  sortBy: string | null | undefined,
  sortDir: ListSortDir | null | undefined,
  options?: ClientSortOptions,
): T[] {
  if (
    !sortBy ||
    sortBy === 'null' ||
    !sortDir ||
    (sortDir !== 'asc' && sortDir !== 'desc') ||
    !rows?.length
  ) {
    return rows ?? [];
  }
  const dir = sortDir === 'asc' ? 1 : -1;
  const getValue =
    options?.getValue ??
    ((row: unknown, key: string) =>
      (row as Record<string, unknown>)?.[key] ?? null);

  return [...rows].sort((a, b) => {
    const av = getValue(a, sortBy);
    const bv = getValue(b, sortBy);
    const aEmpty = isEmptySortValue(av);
    const bEmpty = isEmptySortValue(bv);
    // NULLS LAST — 오름/내림 모두 빈 값은 맨 뒤
    if (aEmpty && bEmpty) return 0;
    if (aEmpty) return 1;
    if (bEmpty) return -1;

    if (isPureNumber(av) && isPureNumber(bv)) {
      const aNum = typeof av === 'number' ? av : Number(av);
      const bNum = typeof bv === 'number' ? bv : Number(bv);
      if (aNum < bNum) return -1 * dir;
      if (aNum > bNum) return 1 * dir;
      return 0;
    }

    const aStr = String(av).trim();
    const bStr = String(bv).trim();
    const groupCmp = scriptGroup(aStr) - scriptGroup(bStr);
    if (groupCmp !== 0) return groupCmp * dir;

    // 그룹 내 가나다 / A-Z — ko locale
    const cmp = aStr.localeCompare(bStr, 'ko', {
      numeric: true,
      sensitivity: 'base',
    });
    return cmp * dir;
  });
}
