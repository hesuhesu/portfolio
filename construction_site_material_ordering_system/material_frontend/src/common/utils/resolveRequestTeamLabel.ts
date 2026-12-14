/**
 * @file 지급/구매 요청 시 요청팀 라벨 결정
 * @description role 3·4는 고정 라벨, 팀원(5) 등은 jwt/site 팀명 사용.
 * String(null) → "null" 문자열이 DB에 들어가는 문제를 막는다.
 */

/** null/undefined/"null" 문자열을 빈 값으로 정리 */
const sanitizeTeamName = (value?: string | null): string => {
  if (value == null) return '';
  const trimmed = String(value).trim();
  if (trimmed === '' || trimmed === 'null' || trimmed === 'undefined') {
    return '';
  }
  return trimmed;
};

/**
 * 요청팀 표시/저장 값
 * - 책임관리자(3) / 일반관리자(4): 고정 라벨
 * - 그 외(팀원 등): jwt 팀명 → site.teamName 순
 */
export const resolveRequestTeamLabel = (params: {
  role: number | null;
  /** siteInfo 에 실린 teamName (없을 수 있음) */
  siteTeamName?: string | null;
  /** useRole().findTeamName(siteId) — jwt.sites.list 기준 */
  jwtTeamName?: string | null;
}): string => {
  const { role, siteTeamName, jwtTeamName } = params;
  if (role === 3) return '책임관리자';
  if (role === 4) return '일반관리자';
  return sanitizeTeamName(jwtTeamName) || sanitizeTeamName(siteTeamName);
};

/** 목록/상세 표시 — DB에 남은 "null" 문자열도 '-' */
export const formatRequestTeamDisplay = (value?: string | null): string =>
  sanitizeTeamName(value) || '-';
