/**
 * 역할 코드
 * 1 통합관리자 / 2 영업팀원 / 3 고객 / 4 영업팀장 / 5 영업관리
 */
export const Role = {
  MANAGER: 1,
  SALES_MEMBER: 2,
  VENDOR: 3,
  RSM: 4,
  CE: 5,
} as const;

export type RoleCode = (typeof Role)[keyof typeof Role];

export const ROLE_LABEL: Record<RoleCode, string> = {
  [Role.MANAGER]: '통합관리자',
  [Role.SALES_MEMBER]: '영업팀원',
  [Role.VENDOR]: '고객',
  [Role.RSM]: '영업팀장',
  [Role.CE]: '영업관리',
};

export const toRole = (role?: string | number | null): number | null => {
  if (role === null || role === undefined || role === '') return null;
  const n = Number(role);
  return Number.isNaN(n) ? null : n;
};

/** 통합관리자 */
export const isManager = (role?: string | number | null) =>
  toRole(role) === Role.MANAGER;

/** 고객 */
export const isVendor = (role?: string | number | null) =>
  toRole(role) === Role.VENDOR;

/** 영업팀장 */
export const isRsm = (role?: string | number | null) =>
  toRole(role) === Role.RSM;

/** 영업관리 */
export const isCe = (role?: string | number | null) =>
  toRole(role) === Role.CE;

/** 영업팀원·팀장·영업관리 (내부 영업 스태프) */
export const isSalesStaff = (role?: string | number | null) => {
  const r = toRole(role);
  return r === Role.SALES_MEMBER || r === Role.RSM || r === Role.CE;
};

/** 통합관리자·영업 스태프 (고객 제외) */
export const isInternalUser = (role?: string | number | null) =>
  isManager(role) || isSalesStaff(role);

/** 업로드·삭제 등 관리자 전용 */
export const canAdminMutate = (role?: string | number | null) =>
  isManager(role);

/** 전체 거래처 조회 가능 (통합관리자·영업관리) */
export const canViewAllVendors = (role?: string | number | null) =>
  isManager(role) || isCe(role);

/** 계약 관리 접근 (통합관리자·영업 스태프) */
export const canAccessContractManage = (role?: string | number | null) =>
  isInternalUser(role);

/** 계정/배너/통계 관리 (통합관리자만) */
export const canAccessAdminMenu = (role?: string | number | null) =>
  isManager(role);

export const getRoleLabel = (role?: string | number | null) => {
  const r = toRole(role);
  if (r === null) return '-';
  return ROLE_LABEL[r as RoleCode] ?? '-';
};

/**
 * 직원 목록에서 role 필드가 없을 때 CE·팀장 정보로 직무 추론
 * CE > 팀장 > 팀원 우선
 */
export const resolveSalesJobRole = (
  sgrp: string,
  ceUids: string[] = [],
  teamLeaderSgrps: string[] = [],
): RoleCode => {
  if (ceUids.includes(sgrp)) return Role.CE;
  if (teamLeaderSgrps.includes(sgrp)) return Role.RSM;
  return Role.SALES_MEMBER;
};

/** 영업팀 목록에서 사용하는 최소 팀 정보 */
export interface TeamLike {
  teamCode: string;
  teamName?: string | null;
  leaderSgrp?: string | null;
  members?: string[];
}

/** sgrp가 팀장으로 지정된 팀 조회 */
export const findLedTeam = <T extends TeamLike>(
  sgrp?: string | null,
  teams: T[] = [],
): T | undefined => {
  if (!sgrp) return undefined;
  return teams.find((team) => team.leaderSgrp === sgrp);
};

/** sgrp가 팀원으로 소속된 팀 조회 */
export const findMemberTeam = <T extends TeamLike>(
  sgrp?: string | null,
  teams: T[] = [],
): T | undefined => {
  if (!sgrp) return undefined;
  return teams.find((team) => team.members?.includes(sgrp));
};

/** `팀명 (코드)` 형태로 표기, 팀 정보가 없으면 '-' */
export const formatTeamLabel = (team?: TeamLike | null): string => {
  if (!team) return '-';
  return team.teamName
    ? `${team.teamName} (${team.teamCode})`
    : team.teamCode;
};
