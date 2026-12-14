import { pathMatchesPrefix } from './pathPrefix';

export const URL = process.env.REACT_APP_URL_PATH ?? '';

export const KNOWN_ROLES = ['1', '2', '3', '4'] as const;

/** 테스트·문서: env 미설정 시 20008958 단일 ID를 주문 전용 집합으로 사용 */
const rawOrderOnlyFranchiseIdsCsv =
  process.env.REACT_APP_ORDER_ONLY_FRANCHISE_IDS?.trim() || '20008958';

export const ORDER_ONLY_FRANCHISE_ID_SET = new Set(
  rawOrderOnlyFranchiseIdsCsv
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean),
);

const NOTICE_BLOCKED_FRANCHISE_IDS_CSV =
  process.env.REACT_APP_NOTICE_BLOCKED_FRANCHISE_IDS ?? '';

export const NOTICE_BLOCKED_FRANCHISE_ID_SET = new Set(
  NOTICE_BLOCKED_FRANCHISE_IDS_CSV.split(',')
    .map((id) => id.trim())
    .filter(Boolean),
);

/** 신규 통계: env에 나열한 JWT userId만 허용(미설정이면 기존 role·메뉴 규칙만 적용) */
const NEW_STATISTICS_ALLOWED_USER_IDS_CSV =
  process.env.REACT_APP_NEW_STATISTICS_ALLOWED_USER_IDS?.trim() ?? '';

const NEW_STATISTICS_ALLOWED_USER_ID_SET = new Set(
  NEW_STATISTICS_ALLOWED_USER_IDS_CSV.split(',')
    .map((id) => id.trim())
    .filter(Boolean),
);

const NEW_STATISTICS_PATH_PREFIX = `${URL}/statistics/new-statistics`;

/** env 화이트리스트가 있을 때 해당 경로는 허용 userId만 통과(JWT claims.userId는 숫자일 수 있음) */
export function isNewStatisticsBlockedByUserId(
  pathname: string,
  userId: string | number | undefined | null,
): boolean {
  if (NEW_STATISTICS_ALLOWED_USER_ID_SET.size === 0) return false;
  if (!pathMatchesPrefix(pathname, NEW_STATISTICS_PATH_PREFIX)) return false;
  const uid =
    userId === undefined || userId === null ? '' : String(userId).trim();
  return !uid || !NEW_STATISTICS_ALLOWED_USER_ID_SET.has(uid);
}
