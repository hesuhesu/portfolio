// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { useAtomValue } from 'jotai';
import { Outlet } from 'react-router-dom';
import { CustomModal } from './common/components/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom10,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
  modal_state_atom6,
  modal_state_atom7,
  modal_state_atom8,
  modal_state_atom9,
} from './common/components/modal/state';
import GlobalLoading from './common/components/spinner/GlobalLoading';
import Toast from './common/components/toast/Toast';
import './styles/common/my_scss.scss';
import './styles/index.scss';

// 1. App 바깥에 queryClient 생성 (싱글톤)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retryDelay: (attempt) =>
        Math.min(attempt > 1 ? 2 ** attempt * 1000 : 1000, 30 * 1000),
      refetchOnWindowFocus: false,
    },
  },
});

// 2. App 내부 UI 구성
export default function App() {
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);
  const modalState6 = useAtomValue(modal_state_atom6);
  const modalState7 = useAtomValue(modal_state_atom7);
  const modalState8 = useAtomValue(modal_state_atom8);
  const modalState9 = useAtomValue(modal_state_atom9);
  const modalState10 = useAtomValue(modal_state_atom10);

  return (
    <QueryClientProvider client={queryClient}>
      <Toast />
      <GlobalLoading />

      <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} />
      <CustomModal modalState={modalState6} />
      <CustomModal modalState={modalState7} />
      <CustomModal modalState={modalState8} />
      <CustomModal modalState={modalState9} />
      <CustomModal modalState={modalState10} />

      {/** data 모니터링 시 주석 해제 */}
      {/* <ReactQueryDevtools initialIsOpen={true} /> */}
      <Outlet />
    </QueryClientProvider>
  );
}
