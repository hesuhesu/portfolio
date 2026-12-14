// App.tsx
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useAtomValue, useSetAtom } from 'jotai';
import { PropsWithChildren, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { CustomModal } from './common/components/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
} from './common/components/modal/state';
import GlobalLoading from './common/components/spinner/GlobalLoading';
import Toast from './common/components/toast/Toast';
import { globalLoadingAtom } from './common/state';
import './styles/common/my_css.scss';
import './styles/index.scss';

// if (
//   import.meta.env.VITE_MODE === 'local' ||
//   import.meta.env.VITE_MODE === 'development' ||
//   import.meta.env.VITE_MODE === 'production'
// ) {
//   // 기존 로그 전부 무효화
//   console.log = () => {};
//   console.warn = () => {};
//   console.error = () => {};
//   console.info = () => {};
// }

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
// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       retryDelay: (attempt) =>
//         Math.min(attempt > 1 ? 2 ** attempt * 1000 : 1000, 30 * 1000),
//       refetchOnWindowFocus: false,
//     },
//   },
//   mutationCache: new MutationCache({
//     onMutate: () => {
//       queryClient.setQueryData(['__global_spinner'], true);
//     },
//     onSettled: () => {
//       queryClient.setQueryData(['__global_spinner'], false);
//     },
//   }),
// });

// 2. Provider 래퍼 컴포넌트 (children 타입 지정)
function QueryProviderWithLoading({ children }: PropsWithChildren) {
  const setGlobalLoading = useSetAtom(globalLoadingAtom);

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe(() => {
      const isLoading = queryClient.getQueryData(['__global_spinner']) ?? false;
      setGlobalLoading(!!isLoading);
    });
    return () => unsubscribe();
  }, [setGlobalLoading]);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

// 3. App 내부 UI 구성
export default function App() {
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);
  return (
    <QueryClientProvider client={queryClient}>
      <Toast />
      <GlobalLoading />

      <CustomModal modalState={modalState1} />
      <CustomModal modalState={modalState2} />
      <CustomModal modalState={modalState3} />
      <CustomModal modalState={modalState4} />
      <CustomModal modalState={modalState5} />

      <Outlet />
    </QueryClientProvider>
  );
}
// export default function App() {
//   const modalState1 = useAtomValue(modal_state_atom1);
//   const modalState2 = useAtomValue(modal_state_atom2);
//   const modalState3 = useAtomValue(modal_state_atom3);
//   const modalState4 = useAtomValue(modal_state_atom4);
//   const modalState5 = useAtomValue(modal_state_atom5);

//   return (
//     <QueryProviderWithLoading>
//       <Toast />
//       <GlobalLoading />

//       <CustomModal modalState={modalState1} />
//       <CustomModal modalState={modalState2} />
//       <CustomModal modalState={modalState3} />
//       <CustomModal modalState={modalState4} />
//       <CustomModal modalState={modalState5} />

//       {/* <ReactQueryDevtools initialIsOpen={true} /> */}
//       <Outlet />
//     </QueryProviderWithLoading>
//   );
// }
