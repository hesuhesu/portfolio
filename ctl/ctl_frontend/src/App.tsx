/**
 * @file 앱 셸 (모든 Route의 부모)
 * @description React Query 싱글톤 · Toast/GlobalLoading/ModalHost · `<Outlet />`으로 자식 Route 렌더
 * @note refetchOnWindowFocus: false — 탭 전환 시 불필요한 API 재요청 방지
 */
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { Outlet } from 'react-router-dom';
import { ModalHost } from './common/components/modal/ModalHost';
import GlobalLoading from './common/components/spinner/GlobalLoading';
import Toast from './common/components/toast/Toast';
import { useGlobalMyTableColumnResize } from './common/hooks/useGlobalMyTableColumnResize';
import './styles/common/my_css.scss';
import './styles/index.scss';

// 1. App 바깥에 queryClient 생성 (싱글톤)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      retryDelay: (attempt) =>
        Math.min(attempt > 1 ? 2 ** attempt * 1000 : 1000, 30 * 1000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: {
      retry: false,
    },
  },
});

// 2. App 내부 UI 구성
export default function App() {
  // 모든 `.my_table` 헤더 컬럼 너비 드래그 조절
  useGlobalMyTableColumnResize();

  return (
    <QueryClientProvider client={queryClient}>
      <Toast />
      <GlobalLoading />
      <ModalHost />

      {/** data 모니터링 시 주석 해제 */}
      {/* <ReactQueryDevtools initialIsOpen={true} /> */}
      <Outlet />
    </QueryClientProvider>
  );
}
