// ========== WebCrypto Fallback (TypeScript) ==========

if (typeof window.crypto.randomUUID !== 'function') {
  const fallbackUUID = () =>
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    }) as `${string}-${string}-${string}-${string}-${string}`;

  window.crypto.randomUUID = fallbackUUID;
}

// =====================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import RouterConfig from './router/RouterConfig';
import './assets/fonts/pretendard.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { initLanguage } from './common/utils/language';

// ⭐ 여기서 먼저 실행
initLanguage();

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(<RouterProvider router={RouterConfig} />);
