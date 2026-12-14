import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { hasRefreshCredential, reissueAccessToken } from './authTokenRefresh';
import { handleSessionExpired } from './sessionExpired';

/** reissue 등 액세스 토큰 없이 호출할 API */
export type AxiosConfigWithSkipAuth = InternalAxiosRequestConfig & {
  skipAuth?: boolean;
};

function isSkipAuth(config: AxiosConfigWithSkipAuth): boolean {
  return config.skipAuth === true || config.headers?.skipAuth === true;
}

/**
 * GET params에서 null/undefined/''/"null" 제외.
 * axios 기본은 null을 문자열 "null"로 넣어 Spring 바인딩·sortBy 화이트리스트를 깨뜨린다.
 */
function skipEmptyParams(
  params: Record<string, unknown>,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined) return;
    if (value === '') return;
    if (typeof value === 'string' && value.trim().toLowerCase() === 'null')
      return;
    out[key] = value;
  });
  return out;
}

const BASE_URL = process.env.REACT_APP_SERVER_URL;
const BASE_FILE_SERVER_URL = process.env.REACT_APP_FILE_SERVER_URL;

axios.defaults.baseURL = BASE_URL;

const baseApi: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: {
    serialize: (params) => {
      if (params == null) return '';
      if (
        typeof URLSearchParams !== 'undefined' &&
        params instanceof URLSearchParams
      ) {
        return params.toString();
      }
      const sp = new URLSearchParams();
      const cleaned = skipEmptyParams(params as Record<string, unknown>);
      Object.entries(cleaned).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v === null || v === undefined) return;
            sp.append(key, String(v));
          });
        } else if (typeof value === 'object') {
          sp.append(key, JSON.stringify(value));
        } else {
          sp.append(key, String(value));
        }
      });
      return sp.toString();
    },
  },
});

const baseFileApi: AxiosInstance = axios.create({
  baseURL: BASE_FILE_SERVER_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

baseApi.interceptors.request.use(
  (config: AxiosConfigWithSkipAuth) => {
    const accessToken = localStorage.getItem('hanahearing_accessToken');

    if (isSkipAuth(config)) {
      delete config.headers.Authorization;
    } else if (accessToken !== 'undefined') {
      config.headers.Authorization = accessToken
        ? `Bearer ${accessToken}`
        : null;
    }

    if (config.data instanceof FormData) {
      // Content-Type 생략 → 브라우저가 boundary 포함 자동 생성
      delete config.headers['Content-Type'];
    }

    return config;
  },
  (error) => {
    // 요청 오류가 있는 작업 수행
    return Promise.reject(error ?? new Error('Request interceptor error'));
  },
);

// 응답 인터셉터
baseApi.interceptors.response.use(
  async (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isSkipAuth(originalRequest)
    ) {
      originalRequest._retry = true;
      if (!hasRefreshCredential()) {
        handleSessionExpired();
        return Promise.reject(error ?? new Error('Response interceptor error'));
      }
      try {
        await reissueAccessToken(baseApi);
        return baseApi(originalRequest);
      } catch (reissueError) {
        return Promise.reject(
          reissueError ?? new Error('Token reissue retry failed'),
        );
      }
    }
    return Promise.reject(error ?? new Error('Response interceptor error'));
  },
);

export { baseApi, baseFileApi };
