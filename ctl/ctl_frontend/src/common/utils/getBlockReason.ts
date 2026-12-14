/**
 * @file private 라우트 메뉴 접근 차단 사유
 * @description 시스템 role(1·2) — 일반 사용자의 관리자 전용 URL 차단 + menuPermissions 조회 권한
 * @see menuPermissionUtils.ts — getSystemRoleBlockReason, resolveMenuIdFromPath, canViewMenu
 */
import { GetMyFormMenuPermissions } from '../../interfaces/내정보';
import {
  canViewMenu,
  getSystemRoleBlockReason,
  resolveMenuIdFromPath,
} from './menuPermissionUtils';

const CONTEXT_PATH = (import.meta.env.VITE_BASE_URL || '').replace(/\/+$/, '');

/** DB menu 미등록 private 경로 — 권한 검사 제외 */
const MENU_GUARD_EXEMPT_PATHS = [
  '/privacy-policy',
  '/terms-of-service',
];

const normalizePath = (pathname: string): string => {
  let path = pathname.replace(CONTEXT_PATH, '');
  if (!path.startsWith('/')) path = `/${path}`;
  return path.replace(/\/+$/, '') || '/';
};

export const MENU_ACCESS_DENIED_MESSAGE =
  '해당 메뉴에 대한 접근 권한이 없습니다.';

/**
 * 메뉴 접근 차단 사유
 * @returns 차단 시 메시지 — jwt 미로드·제외 경로·menuId 없음·조회 가능 시 null
 */
export function getMenuAccessBlockReason(
  permissions: GetMyFormMenuPermissions[] | undefined,
  pathname: string,
  systemRole?: string,
): string | null {
  const normalized = normalizePath(pathname);

  if (
    MENU_GUARD_EXEMPT_PATHS.some(
      (exempt) => normalized === exempt || normalized.startsWith(`${exempt}/`),
    )
  ) {
    return null;
  }

  const systemBlock = getSystemRoleBlockReason(
    systemRole,
    pathname,
    CONTEXT_PATH,
  );
  if (systemBlock) return systemBlock;

  const menuId = resolveMenuIdFromPath(pathname, CONTEXT_PATH);
  if (menuId === null) return null;

  // GET /api/my 로딩 전 — PrivateLayout 이 jwt 를 채울 때까지 차단하지 않음
  if (!permissions) return null;

  if (!canViewMenu(permissions, menuId)) {
    return MENU_ACCESS_DENIED_MESSAGE;
  }

  return null;
}
