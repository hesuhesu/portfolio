// vite-env.d.ts
/// <reference types="vite/client" />

// env.d.ts (또는 vite-env.d.ts)
interface ImportMetaEnv {
  readonly VITE_SERVER_URL: string;
  readonly VITE_FILE_SERVER_URL: string;
  readonly VITE_CLIENT_URL: string;
  readonly VITE_BASE_URL: string;
  readonly VITE_APP_ENV: string;
  readonly VITE_KAKAO_JS_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
