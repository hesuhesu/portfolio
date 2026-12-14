/**
 * admin 계정 검증 - 요청
 * POST /api/admin/verify
 */
export interface PostAdminVerifyApiForm {
  id: string;
  password: string;
}

export const defaultPostAdminVerifyApiForm: PostAdminVerifyApiForm = {
  id: 'admin',
  password: '',
};

/**
 * admin 계정 비밀번호 변경 - 요청
 * POST /api/admin/password
 */
export interface PostAdminPasswordApiForm {
  currentPassword: string;
  newPassword: string;
}

export const defaultPostAdminPasswordApiForm: PostAdminPasswordApiForm = {
  currentPassword: '',
  newPassword: '',
};
