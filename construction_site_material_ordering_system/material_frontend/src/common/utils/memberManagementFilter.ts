import { GetMemberApiForm } from '../../interface/member';
import { GetTeamFormList } from '../../interface/team';

/** 소속 select — 책임·일반관리자 (팀 ID와 구분) */
export const MEMBER_AFFILIATION_ROLE_3 = 'role:3';
export const MEMBER_AFFILIATION_ROLE_4 = 'role:4';

export const MEMBER_VIEW_PRICE_FILTER_OPTIONS = [
  { value: '', label: '단가 전체' },
  { value: 'open', label: '공개' },
  { value: 'closed', label: '비공개' },
];

export const MEMBER_STATUS_FILTER_OPTIONS = [
  { value: '', label: '상태 전체' },
  { value: '2', label: '승인' },
  { value: '1', label: '대기' },
  { value: '3', label: '거절' },
];

export const isMemberRoleAffiliationValue = (
  teamId: string | null | undefined,
): boolean =>
  teamId === MEMBER_AFFILIATION_ROLE_3 ||
  teamId === MEMBER_AFFILIATION_ROLE_4;

/** 소속 select → 클라이언트 Lv 필터 */
export const memberAffiliationToRoleFilter = (
  teamId: string | null | undefined,
): string => {
  if (teamId === MEMBER_AFFILIATION_ROLE_3) return '3';
  if (teamId === MEMBER_AFFILIATION_ROLE_4) return '4';
  return '';
};

/** 멤버 목록 API — 팀 ID만 전달 (관리자 소속 값은 제외) */
export const memberAffiliationToApiTeamId = (
  teamId: string | null | undefined,
): string | null => {
  if (!teamId || isMemberRoleAffiliationValue(teamId)) return '';
  return teamId;
};

export const buildMemberApiSearchParams = (
  params: GetMemberApiForm,
): GetMemberApiForm => ({
  ...params,
  teamId: memberAffiliationToApiTeamId(params.teamId),
});

/** 소속 필터 옵션 — 전체 · 책임/일반관리자 · 팀 */
export const buildMemberAffiliationFilterOptions = (
  teams: GetTeamFormList[] | undefined,
) => [
  { value: '', label: '소속 전체' },
  { value: MEMBER_AFFILIATION_ROLE_3, label: '책임관리자' },
  { value: MEMBER_AFFILIATION_ROLE_4, label: '일반관리자' },
  ...(teams?.map((team) => ({
    value: String(team.teamId),
    label: team.teamName,
  })) ?? []),
];

/** @deprecated buildMemberAffiliationFilterOptions 사용 */
export const buildMemberTeamFilterOptions = buildMemberAffiliationFilterOptions;
