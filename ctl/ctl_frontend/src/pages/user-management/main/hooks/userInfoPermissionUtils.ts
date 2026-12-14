/**
 * @file UserInfo 메뉴 권한 ↔ PUT /api/member menuPermissions 변환
 * @description role 비트 — 조회(1) · 추가/수정(2) · 삭제(4)
 */

import {
  GetMemberDetailFormMenuPermissions,
  PutMemberApiFormMenuPermissions,
} from '../../../../interfaces/사용자관리';

export type PermissionField = 'canView' | 'canEdit' | 'canDelete';

export type MenuPermissionRow = {
  menuId: number;
  menuName: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

export const PERMISSION_BIT = {
  view: 1,
  edit: 2,
  delete: 4,
} as const;

/** GET /api/member/detail menuPermissions → 테이블 행 */
export const mapDetailPermissionsToRows = (
  permissions?: GetMemberDetailFormMenuPermissions[],
): MenuPermissionRow[] =>
  (permissions ?? []).map((permission) => {
    const role = Number(permission.role ?? 0);
    return {
      menuId: permission.menuId ?? 0,
      menuName: permission.menuName ?? '',
      canView: (role & PERMISSION_BIT.view) !== 0,
      canEdit: (role & PERMISSION_BIT.edit) !== 0,
      canDelete: (role & PERMISSION_BIT.delete) !== 0,
    };
  });

export const encodePermissionMode = (row: MenuPermissionRow): number =>
  (row.canView ? PERMISSION_BIT.view : 0) +
  (row.canEdit ? PERMISSION_BIT.edit : 0) +
  (row.canDelete ? PERMISSION_BIT.delete : 0);

/** PUT /api/member menuPermissions payload */
export const mapRowsToPutMenuPermissions = (
  rows: MenuPermissionRow[],
): PutMemberApiFormMenuPermissions[] =>
  rows.map((row) => ({
    menuId: String(row.menuId),
    role: String(encodePermissionMode(row)),
  }));

export const applyPermissionToggle = (
  row: MenuPermissionRow,
  field: PermissionField,
  checked: boolean,
): MenuPermissionRow => {
  if (checked) {
    if (field === 'canDelete') {
      return { ...row, canView: true, canEdit: true, canDelete: true };
    }
    if (field === 'canEdit') {
      return { ...row, canView: true, canEdit: true };
    }
    return { ...row, canView: true };
  }

  if (field === 'canView') {
    return { ...row, canView: false, canEdit: false, canDelete: false };
  }
  if (field === 'canEdit') {
    return { ...row, canEdit: false, canDelete: false };
  }
  return { ...row, canDelete: false };
};
