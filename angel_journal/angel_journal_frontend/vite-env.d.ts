// vite-env.d.ts
/// <reference types="vite/client" />

// env.d.ts (또는 vite-env.d.ts)
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_URL_PATH?: string;
  readonly VITE_CLIENT_URL: string;
  readonly VITE_FILE_SERVER_URL: string;
  readonly VITE_MODE: 'development' | 'production' | 'local';
  readonly VITE_NAVER_CLIENT_ID: string;
  readonly VITE_NAVER_CLIENT_SECRET: string;
  // 다른 환경 변수도 여기에 명시
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
