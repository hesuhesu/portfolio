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
  // 🚀 대용량 데이터 처리를 위한 타임아웃 설정
  timeout: 600000, // 10분 (600초)
});

const baseFileApi: AxiosInstance = axios.create({
  baseURL: BASE_FILE_SERVER_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const kioBaseApi: AxiosInstance = axios.create({
  baseURL: BASE_URL,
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
  // window.location에 'kio'가 포함되어 있는지 확인
  const isKio = window.location.href.includes('kio');

  // 키 선택
  const key = isKio ? 'kio_angel_accessToken' : 'angel_accessToken';

  const token = localStorage.getItem(key);

  // 잘못된 값이거나 없는 경우 무효 처리
  if (!token || token === 'undefined' || token === 'null') {
    return null;
  }

  return token;
}

/**
 * axios 인터셉터와 동일한 규칙의 액세스 토큰.
 * SSE처럼 axios를 쓰지 않는 fetch 호출에서 Authorization을 맞추기 위해 사용한다.
 */
export function getClientAccessToken(): string | null {
  return getAccessTokenSafe();
}

baseApi.interceptors.request.use(
  (config) => {
    config.headers = config.headers ?? {};

    config.headers['schoolOid'] = config.headers['schoolOid'] =
      localStorage.getItem('schoolOid') || null;
    config.headers['schoolSub'] = config.headers['schoolSub'] =
      localStorage.getItem('schoolSub') || null;

    // 현재 페이지 주소 정보
    config.headers['X-Page-Path'] = window.location.pathname;
    config.headers['X-Page-Full'] = window.location.href;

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

kioBaseApi.interceptors.request.use(
  (config) => {
    config.headers = config.headers ?? {};

    config.headers['schoolOid'] = config.headers['schoolOid'] =
      localStorage.getItem('kio_schoolOid') || null;
    config.headers['schoolSub'] = config.headers['schoolSub'] =
      localStorage.getItem('kio_schoolSub') || null;

    // 현재 페이지 주소 정보
    config.headers['X-Page-Path'] = window.location.pathname;
    config.headers['X-Page-Full'] = window.location.href;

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
  async (error) => {
    const originalRequest = error.config;

    const status = error.response?.status;
    const type = error.response?.data?.type;

    if (status === 401) {
      if (type === 'ACCESS') {
        if (originalRequest._retry) {
          return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
          await reissueAccessToken();
          return baseApi(originalRequest);
        } catch (e) {
          return Promise.reject(e);
        }
      } else if (type === 'REFRESH') {
        // 재로그인 유도
        // alert('접근 권한이 없습니다. 다시 로그인 해주세요.');
        window.location.href = `${import.meta.env.VITE_URL_PATH}/login`;
        return;
      }
    } else if (status === 403) {
      // 재로그인 유도
      // alert('접근 권한이 없습니다. 다시 로그인 해주세요.');
      window.location.href = `${import.meta.env.VITE_URL_PATH}/login`;
      return;
    }

    return Promise.reject(error);
  },
);

kioBaseApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const status = error.response?.status;
    const type = error.response?.data?.type;

    if (status === 401) {
      if (type === 'ACCESS') {
        if (originalRequest._retry) {
          return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
          await kioReissueAccessToken();
          return kioBaseApi(originalRequest);
        } catch (e) {
          return Promise.reject(e);
        }
      } else if (type === 'REFRESH') {
        // 재로그인 유도
        //alert('접근 권한이 없습니다. 다시 로그인 해주세요.');
        localStorage.removeItem('kio_angel_accessToken');
        localStorage.removeItem('kio_authId');
        localStorage.removeItem('kio_authPw');
        localStorage.removeItem('kio_autoLogin');
        window.location.href = `${import.meta.env.VITE_URL_PATH}/kio`;
        return;
      }
    } else if (status === 403) {
      // 재로그인 유도
      // alert('접근 권한이 없습니다. 다시 로그인 해주세요.');
      localStorage.removeItem('kio_angel_accessToken');
      localStorage.removeItem('kio_authId');
      localStorage.removeItem('kio_authPw');
      localStorage.removeItem('kio_autoLogin');
      window.location.href = `${import.meta.env.VITE_URL_PATH}/kio`;
      return;
    }

    return Promise.reject(error);
  },
);

const reissueAccessToken = async () => {
  // const token = localStorage.getItem('angel_accessToken');
  // if (!token) return; // 토큰 없으면 그냥 종료

  try {
    const res = await baseApi.post(
      '/api/auth/reissue',
      {},
      {
        withCredentials: true,
        headers: { skipAuth: true }, // Authorization 넣지 않도록
      },
    );

    const newAccessToken = res?.data?.result?.accessToken;
    localStorage.setItem('angel_accessToken', newAccessToken);

    if (res?.data?.code === '0000') {
      localStorage.setItem('angel_accessToken', res?.data?.result?.accessToken);
      return;
    }
    console.error('토큰 재발급 실패:', res?.data);
  } catch (err: any) {}
};

const kioReissueAccessToken = async () => {
  // const token = localStorage.getItem('angel_accessToken');
  // if (!token) return; // 토큰 없으면 그냥 종료

  try {
    const res = await kioBaseApi.post(
      '/api/auth/reissue',
      {},
      {
        withCredentials: true,
        headers: { skipAuth: true }, // Authorization 넣지 않도록
      },
    );

    const newAccessToken = res?.data?.result?.accessToken;
    localStorage.setItem('kio_angel_accessToken', newAccessToken);

    if (res?.data?.code === '0000') {
      localStorage.setItem(
        'kio_angel_accessToken',
        res?.data?.result?.accessToken,
      );
      return;
    }
    console.error('토큰 재발급 실패:', res?.data);
  } catch (err: any) {}
};

/**
 * SSE 재연결 시 axios 인터셉터 없이 access token 을 갱신한다.
 */
export async function reissueClientAccessToken(): Promise<boolean> {
  try {
    await reissueAccessToken();
    return !!getAccessTokenSafe();
  } catch {
    return false;
  }
}

export { baseApi, baseFileApi, kioBaseApi };
