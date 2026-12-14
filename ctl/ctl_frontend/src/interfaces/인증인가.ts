/**
 * 로그인 API - 요청
 * POST /api/auth/login
 */
export interface PostAuthLoginApiForm {
  loginId: string;
  password: string;
}

export const defaultPostAuthLoginApiForm: PostAuthLoginApiForm = {
  loginId: '',
  password: '',
};

/**
 * 비밀번호 재설정 — 인증번호 발송
 * POST /api/auth/password-reset/send-code
 */
export interface PostAuthPasswordResetSendCodeApiForm {
  loginId: string;
  email: string;
}

/**
 * 비밀번호 재설정 — 인증번호 확인
 * POST /api/auth/password-reset/verify-code
 */
export interface PostAuthPasswordResetVerifyCodeApiForm {
  loginId: string;
  code: string;
}

/**
 * 비밀번호 재설정 — 새 비밀번호 저장
 * POST /api/auth/password-reset/confirm
 */
export interface PostAuthPasswordResetConfirmApiForm {
  loginId: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
}
