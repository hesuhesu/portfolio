/**
 * 비밀번호 생성기(개발 후 반드시 지울 것) - 요청
 * POST /api/auth/test/password
 */
export interface PostAuthTestPasswordApiForm {}

/**
 * 로그인 api - 요청
 * POST /api/auth/login
 */
export interface PostAuthLoginApiForm {
  id: string;
  password: string;
}

export const defaultPostAuthLoginApiForm: PostAuthLoginApiForm = {
  id: '',
  password: '',
};

/**
 * 로그인 api - 응답
 * POST /api/auth/login
 */
export interface PostAuthLoginForm {
  uid: string;
  password: string;
  accessToken: string;
  isPasswordInitialized: boolean;
  role: string;
  authCodeIssuedTime: string;
}

/**
 * 이메일 인증번호 전송 api - 요청
 * POST /api/auth/email
 */
export interface PostAuthEmailApiForm {
  email: string;
}

export const defaultPostAuthEmailApiForm: PostAuthEmailApiForm = {
  email: '',
};

/**
 * 인증번호 확인 - 요청
 * GET /api/auth/code
 */
export interface GetAuthCodeApiForm {
  authCode: string;
}

export const defaultGetAuthCodeApiForm: GetAuthCodeApiForm = {
  authCode: '',
};

/**
 * 인증번호 확인 - 응답
 * GET /api/auth/code
 */
export interface GetAuthCodeForm {}

/**
 * 이메일 인증번호 전송 api [비밀번호 재설정용] - 인증절차 안 거침 - 요청
 * POST /api/auth/email/no-auth
 */
export interface PostAuthEmailNoAuthApiForm {
  code: string | null;
  uemail: string | null;
}

export const defaultPostAuthEmailNoAuthApiForm: PostAuthEmailNoAuthApiForm = {
  code: '',
  uemail: '',
};

/**
 * 인증번호 확인 - 인증,인가 안 거침 - 요청
 * GET /api/auth/code/no-auth
 */
export interface GetAuthCodeNoAuthApiForm {
  code: string;
  authCode: string;
}

export const defaultGetAuthCodeNoAuthApiForm: GetAuthCodeNoAuthApiForm = {
  code: '',
  authCode: '',
};

/**
 * 인증번호 확인 - 인증,인가 안 거침 - 응답
 * GET /api/auth/code/no-auth
 */
export interface GetAuthCodeNoAuthForm {}
