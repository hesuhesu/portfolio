import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',  // 모든 네트워크 인터페이스에서 접속 허용
    port: 5173, // 원하는 포트
    allowedHosts: [
      '8136d6fd063e.ngrok-free.app',  // 할 때마다 변경됨
    ],
  },
})
