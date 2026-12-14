import axios, { AxiosInstance } from 'axios';
import { getFileServerBaseUrl } from './getFileServerBaseUrl';

// TypeScript declaration for import.meta.env
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // add other env variables here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

const BASE_URL = import.meta.env.VITE_SERVER_URL;
const BASE_FILE_SERVER_URL = getFileServerBaseUrl();

axios.defaults.baseURL = BASE_URL;

const baseApi: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const baseFileApi: AxiosInstance = axios.create({
  baseURL: BASE_FILE_SERVER_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// baseApi.interceptors.request.use(
//   (config) => {
//     // 요청이 전달되기 전에 작업 수행
//     const accessToken = localStorage.getItem('t-nectAccessToken');

//     // 커스텀 플래그가 없다면 Authorization 헤더 설정
//     if (!config.headers?.skipAuth && accessToken && accessToken !== 'undefined') {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     } else {
//       delete config.headers?.Authorization;
//     }

//     if (config.data instanceof FormData) {
//       // Content-Type 생략 → 브라우저가 boundary 포함 자동 생성
//       delete config.headers['Content-Type'];
//     }

//     return config;
//   },
//   (error) => {
//     // 요청 오류가 있는 작업 수행
//     return Promise.reject(error);
//   },
// );

function getAccessTokenSafe(): string | null {
  const token = localStorage.getItem('straumann_accessToken');

  // 잘못된 값이거나 없는 경우 무효 처리
  if (!token || token === 'undefined' || token === 'null') {
    return null;
  }

  return token;
}

baseApi.interceptors.request.use(
  (config) => {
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

/*
baseApi.interceptors.response.use(
  async (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  },
);
* */

// 응답 인터셉터
baseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const code = Number(error.response?.data?.code);
    const currentPath = window.location.pathname;
    const targetPath = `${import.meta.env.VITE_URL_PATH}/service/apply`;
    const targetPathname = new URL(targetPath, window.location.origin).pathname;

    // 무한 루프 방지용 플래그
    const alreadyRedirected = sessionStorage.getItem(
      'redirected_to_service_apply',
    );

    if (status === 403 && code === 2222) {
      // 현재 경로가 이미 목적지이거나, 리디렉션 된 적 있으면 더 이상 수행하지 않음
      if (currentPath === targetPathname || alreadyRedirected === 'true') {
        return Promise.reject(error);
      }

      // 리디렉션 수행
      sessionStorage.setItem('redirected_to_service_apply', 'true');
      window.location.href = targetPath;
      return; // 이동 후 코드 실행 방지
    }

    return Promise.reject(error);
  },
);

export { baseApi, baseFileApi };
