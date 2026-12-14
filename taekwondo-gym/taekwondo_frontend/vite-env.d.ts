// vite-env.d.ts
/// <reference types="vite/client" />

// env.d.ts (또는 vite-env.d.ts)
interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_URL_PATH?: string
  // 다른 환경 변수도 여기에 명시
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}