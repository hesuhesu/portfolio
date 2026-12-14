/**
 * @file GNB·페이지 메뉴 권한 유틸
 * @description GET /api/my — system role(1·2) + menuPermissions 비트(조회1·수정2·삭제4)
 * @description 관리자 전용 GNB/URL: 사용자관리·공통룰 — 선적서류·업체관리는 menuPermissions 만 적용
 * @see pages/user-management/main/hooks/userInfoPermissionUtils.ts — 동일 비트 규칙
 * @see common/layout/private/Menu.tsx
 */

import { GetMyFormMenuPermissions } from '../../interfaces/내정보';

/** DB menu.id — data-h2.sql / MemberManagement findMemberMenuPermissions */
export const MENU_ID = {
  dashboard: 1,
  dailyReport: 2,
  shipping: 3,
  significant: 4,
  workProcessStatus: 5,
  approval: 6,
  userManagement: 7,
  businessManagement: 8,
  ruleManagement: 9,
} as const;

export type MenuId = (typeof MENU_ID)[keyof typeof MENU_ID];

/** JWT·GET /api/my 시스템 역할 — MemberRole code */
export const SYSTEM_ROLE = {
  user: '1',
  admin: '2',
} as const;

export type SystemRoleCode = (typeof SYSTEM_ROLE)[keyof typeof SYSTEM_ROLE];

export const isSystemAdmin = (role?: string | null): boolean =>
  role === SYSTEM_ROLE.admin;

export const isSystemUser = (role?: string | null): boolean =>
  role === SYSTEM_ROLE.user;

/** 관리자(2) 전용 경로 prefix — 업체·선적서류 관리는 menuPermissions 만으로 제어 */
const ADMIN_ONLY_PATH_PREFIXES = [
  '/user-management',
  '/common-role-management',
] as const;

export const SYSTEM_ROLE_ACCESS_DENIED_MESSAGE = {
  adminOnly: '관리자 전용 메뉴입니다.',
} as const;

export const PERMISSION_BIT = {
  view: 1,
  edit: 2,
  delete: 4,
} as const;

/** menuPermissions role 해석 결과 — 페이지·컴포넌트에서 공통 사용 */
export type MenuPermissionFlags = {
  /** 원본 role 점수 (0·1·3·7 등) */
  role: number;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  /** 조회만 허용(role 1) — 수정·삭제 비트 없음 */
  isViewOnly: boolean;
};

export const EMPTY_MENU_PERMISSION: MenuPermissionFlags = {
  role: 0,
  canView: false,
  canEdit: false,
  canDelete: false,
  isViewOnly: false,
};

/** menuId 에 해당하는 role 점수 — 없으면 0 */
export const getMenuRole = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: number,
): number => {
  const matched = permissions?.find((item) => Number(item.menuId) === menuId);
  return Number(matched?.role ?? 0);
};

/**
 * menuId 권한 한 번에 해석
 * @example resolveMenuPermission(jwt?.menuPermissions, MENU_ID.dailyReport).canEdit
 */
export const resolveMenuPermission = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: number,
): MenuPermissionFlags => {
  const role = getMenuRole(permissions, menuId);
  const canView = (role & PERMISSION_BIT.view) !== 0;
  const canEdit = (role & PERMISSION_BIT.edit) !== 0;
  const canDelete = (role & PERMISSION_BIT.delete) !== 0;

  return {
    role,
    canView,
    canEdit,
    canDelete,
    isViewOnly: canView && !canEdit && !canDelete,
  };
};

/** GNB li 노출 — 설정 UI 허용값(0·1·3·7) 기준 role 0 숨김, 0 초과면 조회 허용 */
export const canShowInNav = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: number,
): boolean => getMenuRole(permissions, menuId) > 0;

/** GNB — 사용자관리·공통 룰 (시스템 관리자 + 해당 menuId 권한) */
export const canShowSystemAdminMenuInNav = (
  systemRole: string | undefined,
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: typeof MENU_ID.userManagement | typeof MENU_ID.ruleManagement,
): boolean => isSystemAdmin(systemRole) && canShowInNav(permissions, menuId);

export const canViewMenu = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: number,
): boolean => resolveMenuPermission(permissions, menuId).canView;

export const canEditMenu = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: number,
): boolean => resolveMenuPermission(permissions, menuId).canEdit;

export const canDeleteMenu = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  menuId: number,
): boolean => resolveMenuPermission(permissions, menuId).canDelete;

type PathMenuRule = { prefix: string; menuId: MenuId };

/** pathname → menuId (긴 prefix 우선) — VITE_BASE_URL 제거 후 매칭 */
const PATH_MENU_RULES: PathMenuRule[] = [
  { prefix: '/shipping-document-management', menuId: MENU_ID.shipping },
  { prefix: '/common-role-management', menuId: MENU_ID.ruleManagement },
  { prefix: '/significant', menuId: MENU_ID.significant },
  { prefix: '/work-process-status', menuId: MENU_ID.workProcessStatus },
  { prefix: '/approval-management', menuId: MENU_ID.approval },
  { prefix: '/user-management', menuId: MENU_ID.userManagement },
  { prefix: '/business-management', menuId: MENU_ID.businessManagement },
  { prefix: '/daily-report', menuId: MENU_ID.dailyReport },
  { prefix: '/mainpage', menuId: MENU_ID.dashboard },
];

const normalizeAppPath = (pathname: string, contextPath: string): string => {
  let path = pathname.replace(contextPath, '');
  if (!path.startsWith('/')) path = `/${path}`;
  return path.replace(/\/+$/, '') || '/';
};

/** 현재 경로에 대응하는 menuId — 없으면 null */
export const resolveMenuIdFromPath = (
  pathname: string,
  contextPath = '',
): MenuId | null => {
  const normalized = normalizeAppPath(pathname, contextPath);
  const matched = [...PATH_MENU_RULES]
    .sort((a, b) => b.prefix.length - a.prefix.length)
    .find(
      (rule) =>
        normalized === rule.prefix || normalized.startsWith(`${rule.prefix}/`),
    );
  return matched?.menuId ?? null;
};

/**
 * 시스템 role 기준 pathname 차단 사유
 * @returns 차단 시 메시지 — role 미확정·허용 경로면 null
 */
export const getSystemRoleBlockReason = (
  systemRole: string | undefined,
  pathname: string,
  contextPath = '',
): string | null => {
  if (!systemRole) return null;

  const normalized = normalizeAppPath(pathname, contextPath);

  if (isSystemUser(systemRole)) {
    for (const prefix of ADMIN_ONLY_PATH_PREFIXES) {
      if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
        return SYSTEM_ROLE_ACCESS_DENIED_MESSAGE.adminOnly;
      }
    }
  }

  return null;
};

/** GNB 순서 — 접근 가능한 첫 메뉴 fallback 경로 */
const ACCESSIBLE_MENU_FALLBACKS: {
  path: string;
  menuId: MenuId;
  systemRole?: SystemRoleCode;
}[] = [
  { path: 'mainpage', menuId: MENU_ID.dashboard },
  { path: 'daily-report', menuId: MENU_ID.dailyReport },
  {
    path: 'shipping-document-management/shipping-document-upload',
    menuId: MENU_ID.shipping,
  },
  {
    path: 'shipping-document-management/shipping-document-history',
    menuId: MENU_ID.shipping,
  },
  { path: 'significant/judgment-log', menuId: MENU_ID.significant },
  {
    path: 'work-process-status/final-results',
    menuId: MENU_ID.workProcessStatus,
  },
  { path: 'work-process-status', menuId: MENU_ID.workProcessStatus },
  {
    path: 'approval-management/approval-processing',
    menuId: MENU_ID.approval,
  },
  { path: 'approval-management/approval-log', menuId: MENU_ID.approval },
  {
    path: 'user-management',
    menuId: MENU_ID.userManagement,
    systemRole: SYSTEM_ROLE.admin,
  },
  {
    path: 'common-role-management/role-management',
    menuId: MENU_ID.ruleManagement,
    systemRole: SYSTEM_ROLE.admin,
  },
  { path: 'business-management', menuId: MENU_ID.businessManagement },
];

/** role > 0 인 첫 메뉴 leaf 경로 — 없으면 권한 검사 제외인 privacy-policy */
export const resolveFirstAccessibleMenuPath = (
  permissions: GetMyFormMenuPermissions[] | undefined,
  systemRole?: string,
): string => {
  const matched = ACCESSIBLE_MENU_FALLBACKS.find((item) => {
    if (!canShowInNav(permissions, item.menuId)) return false;
    if (item.systemRole && item.systemRole !== systemRole) return false;
    if (getSystemRoleBlockReason(systemRole, `/${item.path}`)) return false;
    return true;
  });
  return matched?.path ?? 'privacy-policy';
};
