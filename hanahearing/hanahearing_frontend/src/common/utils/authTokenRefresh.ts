import { AxiosInstance } from 'axios';
import { getReissueErrorMessage, handleSessionExpired } from './sessionExpired';

const REFRESH_TOKEN_KEY = 'hanahearing_refreshToken';

export function useCookieRefreshToken(): boolean {
  return process.env.REACT_APP_USE_COOKIE_REFRESH_TOKEN === 'true';
}

/** reissue API 호출에 refresh 자격이 있는지 (쿠키 모드는 항상 시도) */
export function hasRefreshCredential(): boolean {
  if (useCookieRefreshToken()) {
    return true;
  }
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  return refreshToken != null && refreshToken !== '';
}

let reissueInFlight: Promise<void> | null = null;

/** 액세스 토큰 재발급 — 동시 401은 단일 요청으로 합침, 실패 시 throw */
export async function reissueAccessToken(api: AxiosInstance): Promise<void> {
  if (!hasRefreshCredential()) {
    throw new Error('No refresh token');
  }

  if (reissueInFlight) {
    return reissueInFlight;
  }

  reissueInFlight = doReissue(api).finally(() => {
    reissueInFlight = null;
  });

  return reissueInFlight;
}

async function doReissue(api: AxiosInstance): Promise<void> {
  let requestBody: Record<string, string> = {};
  const requestConfig: { skipAuth: boolean; withCredentials?: boolean } = {
    skipAuth: true,
  };

  if (useCookieRefreshToken()) {
    requestConfig.withCredentials = true;
  } else {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (!refreshToken) {
      throw new Error('No refresh token');
    }
    requestBody = { refreshToken };
  }

  try {
    const res = await api.post('/api/auth/reissue', requestBody, requestConfig);

    if (res?.data?.code !== '0000') {
      const message = res?.data?.message ?? 'Token reissue failed';
      handleSessionExpired(message);
      throw new Error(message);
    }

    localStorage.setItem(
      'hanahearing_accessToken',
      res?.data?.result?.accessToken,
    );

    if (!useCookieRefreshToken() && res?.data?.result?.refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, res?.data?.result?.refreshToken);
    }
  } catch (error) {
    handleSessionExpired(getReissueErrorMessage(error));
    throw error;
  }
}
