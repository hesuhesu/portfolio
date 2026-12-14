import {
  NOTICE_BLOCKED_FRANCHISE_ID_SET,
  ORDER_ONLY_FRANCHISE_ID_SET,
} from './envPolicy';

/**
 * 특수 계정 정책:
 * franchiseIds를 쉼표로 분리했을 때 값이 정확히 1개이고,
 * 그 ID가 REACT_APP_ORDER_ONLY_FRANCHISE_IDS(없으면 20008958) 집합에 있으면
 * 데스크톱/모바일 모두 order·customer 계열만 허용한다.
 */
export function isOrderOnlyFranchiseAccount(franchiseIds?: string): boolean {
  if (!franchiseIds) return false;
  const ids = franchiseIds
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);
  return ids.length === 1 && ORDER_ONLY_FRANCHISE_ID_SET.has(ids[0]);
}

/**
 * 공지사항 차단 정책:
 * - JWT franchiseIds(쉼표 문자열) 중
 * - REACT_APP_NOTICE_BLOCKED_FRANCHISE_IDS(쉼표 문자열)에 포함된 값이 있으면 차단
 */
export function isNoticeBlockedAccount(franchiseIds?: string): boolean {
  if (!franchiseIds) return false;
  if (NOTICE_BLOCKED_FRANCHISE_ID_SET.size === 0) return false;

  const ids = franchiseIds
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);

  return ids.some((id) => NOTICE_BLOCKED_FRANCHISE_ID_SET.has(id));
}
