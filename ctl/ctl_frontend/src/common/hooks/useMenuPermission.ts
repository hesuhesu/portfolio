/**
 * @file menuId 기준 메뉴 권한 hook
 * @description jwtInfo.menuPermissions + menuId → canView / canEdit / canDelete
 * @see common/utils/menuPermissionUtils.ts — resolveMenuPermission
 */
import { useAtomValue } from 'jotai';
import { useMemo } from 'react';
import { jwtInfo } from '../state';
import {
  MenuPermissionFlags,
  resolveMenuPermission,
} from '../utils/menuPermissionUtils';

/**
 * menuId 만 넣으면 현재 로그인 사용자의 메뉴 권한 반환
 * @example const { canView, canEdit, canDelete } = useMenuPermission(MENU_ID.dailyReport);
 * @example const { canView, canEdit, canDelete } = useMenuPermission(2);
 */
export const useMenuPermission = (menuId: number): MenuPermissionFlags => {
  const jwt = useAtomValue(jwtInfo);

  return useMemo(
    () => resolveMenuPermission(jwt?.menuPermissions, menuId),
    [jwt?.menuPermissions, menuId],
  );
};
