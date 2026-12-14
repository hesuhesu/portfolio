import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import {
  getAccessTokenSafe,
  handleAuthFailure,
  refreshAccessTokenShared,
} from './authToken';

// TypeScript declaration for import.meta.env
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // add other env variables here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** 재시도 요청 표시 — request 인터셉터가 Authorization 을 덮어쓰지 않도록 */
type RetryAxiosRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

/** trailing `/` 제거 — 수동 URL 결합·일부 프록시에서 `//api` 되는 것 방지 */
const BASE_URL = String(import.meta.env.VITE_SERVER_URL ?? '').replace(
  /\/+$/,
  '',
);
const BASE_FILE_SERVER_URL = String(
  import.meta.env.VITE_FILE_SERVER_URL ?? '',
).replace(/\/+$/, '');

axios.defaults.baseURL = BASE_URL || undefined;

const baseApi: AxiosInstance = axios.create({
  baseURL: BASE_URL || undefined,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

const baseFileApi: AxiosInstance = axios.create({
  baseURL: BASE_FILE_SERVER_URL || undefined,
  headers: {
    'Content-Type': 'application/json',
  },
});

baseApi.interceptors.request.use(
  (config) => {
    const retryConfig = config as RetryAxiosRequestConfig;

    // 재발급 후 재시도 요청은 response 인터셉터에서 넣은 Authorization 유지
    if (retryConfig._retry && config.headers?.Authorization) {
      return config;
    }

    if (!config.headers?.skipAuth) {
      const accessToken = getAccessTokenSafe();

      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      } else {
        delete config.headers?.Authorization;
      }
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// 응답 인터셉터
baseApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryAxiosRequestConfig | undefined;
    const status = error.response?.status;
    const code = Number(error.response?.data?.code);
    const currentPath = window.location.pathname;
    const targetPath = `${import.meta.env.VITE_BASE_URL}/service/apply`;
    const targetPathname = new URL(targetPath, window.location.origin).pathname;

    const alreadyRedirected = sessionStorage.getItem(
      'redirected_to_service_apply',
    );

    if (status === 403 && code === 2222) {
      if (currentPath === targetPathname || alreadyRedirected === 'true') {
        return Promise.reject(error);
      }

      sessionStorage.setItem('redirected_to_service_apply', 'true');
      window.location.href = targetPath;
      return;
    }

    // 401 — accessToken 만료: refresh 후 원래 요청 1회 재시도
    if (status === 401 && originalRequest && !originalRequest._retry) {
      const requestUrl = originalRequest.url || '';

      if (
        requestUrl.includes('/api/auth/token/refresh') ||
        requestUrl.includes('/api/auth/login') ||
        requestUrl.includes('/api/auth/logout')
      ) {
        return Promise.reject(error);
      }

      try {
        const newAccessToken = await refreshAccessTokenShared();

        originalRequest._retry = true;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return baseApi.request(originalRequest);
      } catch {
        return handleAuthFailure(
          '로그인 시간이 만료되었습니다. 다시 로그인해 주세요.',
        );
      }
    }

    return Promise.reject(error);
  },
);

export { baseApi, baseFileApi };
export {
  clearAuthStorage,
  getAccessTokenSafe,
  logoutAuthSession,
  reissueAccessToken,
} from './authToken';
