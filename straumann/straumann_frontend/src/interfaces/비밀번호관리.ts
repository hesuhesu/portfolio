/**
 * 비밀번호 변경 - 요청
 * PATCH /api/manage/password
 */
export interface PatchManagePasswordApiForm {
  authCode?: string | null;
  oldPassword?: string | null;
  newPassword: string | null;
}

export const defaultPatchManagePasswordApiForm: PatchManagePasswordApiForm = {
  authCode: '',
  oldPassword: '',
  newPassword: '',
};

/**
 * 비밀번호 등록[영업 스태프 용] - 요청
 * POST /api/manage/password/sales/user
 */
export interface PostManagePasswordSalesUserApiForm {
  oldPassword: string | null;
  newPassword: string | null;
}

export const defaultPostManagePasswordSalesUserApiForm: PostManagePasswordSalesUserApiForm =
  {
    oldPassword: '',
    newPassword: '',
  };

/**
 * 비밀번호 재설정 - 인증절차 안 거침 - 요청
 * POST /api/manage/password/refresh
 */
export interface PostManagePasswordRefreshApiForm {
  code: string | null;
  authCode: string | null;
  password: string | null;
}

export const defaultPostManagePasswordRefreshApiForm: PostManagePasswordRefreshApiForm =
  {
    code: '',
    authCode: '',
    password: '',
  };
