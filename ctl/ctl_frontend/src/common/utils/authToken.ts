/**
 * @file 액세스·리프레시 토큰 공통 유틸
 * @description localStorage accessToken + httpOnly refresh 쿠키 재발급
 * @see common/utils/axiosConfig.tsx — 401 인터셉터
 */
import axios from 'axios';

export const ACCESS_TOKEN_KEY = 'ctl_accessToken';

const BASE_PATH = import.meta.env.VITE_BASE_URL ?? '';

/**
 * refresh/logout 은 baseApi 미사용(인터셉터 루프 방지).
 * URL은 경로만 넘기고 axios.defaults.baseURL 결합에 맡긴다.
 * (`${VITE_SERVER_URL}/api/...` 수동 결합 시 운영 trailing `/` → `//api` 발생)
 */

/** 동시 401 시 refresh API 중복 호출 방지 */
let refreshPromise: Promise<string> | null = null;
/** refresh 실패 시 로그인 페이지 중복 이동 방지 */
let isRedirectingToLogin = false;

/** accessToken 조회 — 잘못된 localStorage 값 무시 */
export function getAccessTokenSafe(): string | null {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (!token || token === 'undefined' || token === 'null') {
    return null;
  }
  return token;
}

export function setAccessToken(accessToken: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
}

export function clearAuthStorage(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}

/** 현재 화면이 로그인 페이지인지 */
export function isLoginPage(): boolean {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const loginPath = `${BASE_PATH}/login`.replace(/\/$/, '') || '/login';
  return path === loginPath || path.endsWith('/login');
}

/**
 * refreshToken(httpOnly 쿠키)으로 accessToken 재발급
 * — baseApi 미사용 (인터셉터 무한 루프 방지)
 */
export async function reissueAccessToken(): Promise<string> {
  const res = await axios.post(
    '/api/auth/token/refresh',
    {},
    { withCredentials: true },
  );

  const accessToken = res.data?.result?.accessToken as string | undefined;
  if (!accessToken) {
    throw new Error('accessToken missing');
  }

  setAccessToken(accessToken);
  return accessToken;
}

/** refresh 불가 시 로그인으로 이동 */
export function handleAuthFailure(message?: string): Promise<never> {
  clearAuthStorage();

  if (!isLoginPage() && !isRedirectingToLogin) {
    isRedirectingToLogin = true;
    window.location.href = `${BASE_PATH}/login`;
  }

  return Promise.reject(
    new Error(message || '로그인이 필요합니다. 다시 로그인해 주세요.'),
  );
}

/** 401 시 공유 refresh Promise — axios 인터셉터 전용 */
export function refreshAccessTokenShared(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = reissueAccessToken().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

/** 로그아웃 — refresh 쿠키 서버 삭제 */
export async function logoutAuthSession(): Promise<void> {
  try {
    await axios.post('/api/auth/logout', {}, { withCredentials: true });
  } catch {
    // 쿠키 삭제 실패해도 클라이언트 세션은 정리
  } finally {
    clearAuthStorage();
  }
}
