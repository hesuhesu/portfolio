import {
  PostAuthLoginApiForm,
  PostAuthPasswordResetConfirmApiForm,
  PostAuthPasswordResetSendCodeApiForm,
  PostAuthPasswordResetVerifyCodeApiForm,
} from '../interfaces/인증인가';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 로그인 API
 * POST /api/auth/login
 */
export async function postAuthLoginApi(
  data?: PostAuthLoginApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/auth/login`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 비밀번호 재설정 — 인증번호 발송
 * POST /api/auth/password-reset/send-code
 */
export async function postAuthPasswordResetSendCodeApi(
  data?: PostAuthPasswordResetSendCodeApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`/api/auth/password-reset/send-code`, data);
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 비밀번호 재설정 — 인증번호 확인
 * POST /api/auth/password-reset/verify-code
 */
export async function postAuthPasswordResetVerifyCodeApi(
  data?: PostAuthPasswordResetVerifyCodeApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`/api/auth/password-reset/verify-code`, data);
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 비밀번호 재설정 — 새 비밀번호 저장
 * POST /api/auth/password-reset/confirm
 */
export async function postAuthPasswordResetConfirmApi(
  data?: PostAuthPasswordResetConfirmApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`/api/auth/password-reset/confirm`, data);
  } catch (err: any) {
    throw err.response;
  }
}
