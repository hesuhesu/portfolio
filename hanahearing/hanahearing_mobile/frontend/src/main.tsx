import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as JotaiProvider } from 'jotai';
import RouterConfig from './router/RouterConfig';
import { initWebViewSafeArea } from './common/utils/webViewSafeArea';
import {
  initNativeBridgeListener,
  syncAuthToNative,
} from './common/bridge/nativeBridge';
import { getActiveSession } from './common/utils/deviceStore';
import './assets/fonts/pretendard.css';

initWebViewSafeArea();
initNativeBridgeListener();

const activeSession = getActiveSession();
if (activeSession) {
  syncAuthToNative({
    accessToken: activeSession.accessToken,
    refreshToken: activeSession.refreshToken,
    apiBaseUrl: import.meta.env.VITE_SERVER_URL_MOBILE ?? '',
  });
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={RouterConfig} />
  </QueryClientProvider>,
);
