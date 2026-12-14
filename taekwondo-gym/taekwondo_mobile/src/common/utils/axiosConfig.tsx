import axios, { AxiosInstance } from 'axios';

// TypeScript declaration for import.meta.env
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // add other env variables here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

const BASE_URL = import.meta.env.VITE_API_URL;
const BASE_FILE_SERVER_URL = import.meta.env.VITE_FILE_SERVER_URL;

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

baseApi.interceptors.request.use(
  (config) => {
    // 요청이 전달되기 전에 작업 수행
    const accessToken = localStorage.getItem('t-nectAccessToken');

    // 커스텀 플래그가 없다면 Authorization 헤더 설정
    if (!config.headers?.skipAuth && accessToken !== 'undefined') {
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
    return Promise.reject(error);
  },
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
  async (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    console.log(error);

    if (
      error.response?.status === 403 && Number(error?.response?.data?.code) === 2222
    ) {
      originalRequest._retry = true;
      try {

        window.location.href = `${import.meta.env.VITE_URL_PATH}/service/apply`;
        return;
      } catch (reissueError) {
        return Promise.reject(reissueError);
      }
    }
    return Promise.reject(error);
  },
);

export { baseApi, baseFileApi };
