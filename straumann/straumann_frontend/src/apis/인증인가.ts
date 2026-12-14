import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 인증번호 확인
 * GET /api/auth/code
 */
export async function getAuthCodeApi(
  data?: GetAuthCodeApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/auth/code`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 비밀번호 생성기(개발 후 반드시 지울 것)
 * POST /api/auth/test/password
 */
export async function postAuthTestPasswordApi(): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/auth/test/password`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 로그인 api
 * POST /api/auth/login
 */
export async function postAuthLoginApi(
  data: PostAuthLoginApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/auth/login`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 이메일 인증번호 전송 api
 * POST /api/auth/email
 */
export async function postAuthEmailApi(
  data: PostAuthEmailApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/auth/email`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 이메일 인증번호 전송 api [비밀번호 재설정용] - 인증절차 안 거침
 * POST /api/auth/email/no-auth
 */
export async function postAuthEmailNoAuthApi(
  data?: PostAuthEmailNoAuthApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/auth/email/no-auth`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 인증번호 확인 - 인증,인가 안 거침
 * GET /api/auth/code/no-auth
 */
export async function getAuthCodeNoAuthApi(
  data?: GetAuthCodeNoAuthApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/auth/code/no-auth`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  GetAuthCodeApiForm,
  GetAuthCodeNoAuthApiForm,
  PostAuthEmailApiForm,
  PostAuthEmailNoAuthApiForm,
  PostAuthLoginApiForm,
} from '../interfaces/인증인가';
