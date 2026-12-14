import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { useAtomValue } from 'jotai/index';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ConsultationRecordingPipHost } from './page/customer/detail/middle/features/ConsultationRecordingPipHost';
import { CustomModal } from './common/component/modal/CustomModal';
import {
  modal_state_atom1,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
} from './common/component/modal/state';
import Spinner from './common/component/Spinner';
import { AppToastProvider } from './common/hooks/useAppToast';
import { isLoading_atom } from './common/state';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // This function receives a retryAttempt integer and the actual Error and returns the delay to apply before the next attempt in milliseconds.
      retryDelay: (attempt) =>
        Math.min(attempt > 1 ? 2 ** attempt * 1000 : 1000, 30 * 1000),
      refetchOnWindowFocus: false, // default: true, If set to false, the query will not refetch on window focus.
    },
  },
  mutationCache: new MutationCache({
    onMutate: (_variables, mutation) => {
      if (mutation?.options?.meta?.skipGlobalLoading) {
        return;
      }
      queryClient.setQueryData(['__global_spinner'], true);
    },
    onSettled: (_data, _error, _variables, _context, mutation) => {
      if (mutation?.options?.meta?.skipGlobalLoading) {
        return;
      }
      queryClient.setQueryData(['__global_spinner'], false);
    },
  }),
});

export default function App() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((registration) => {
          console.log('ServiceWorker 등록 성공:', registration);
        })
        .catch((error) => {
          console.log('ServiceWorker 등록 실패:', error);
        });
    });
  }

  const setIsLoading = useSetAtom(isLoading_atom);

  const isLoading = useAtomValue(isLoading_atom);
  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe(() => {
      const isLoading = queryClient.getQueryData(['__global_spinner']) ?? false;
      setIsLoading(!!isLoading);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AppToastProvider>
          {isLoading && <Spinner />}

          <CustomModal modalState={modalState1} />
          <CustomModal modalState={modalState2} />
          <CustomModal modalState={modalState3} />
          <CustomModal modalState={modalState4} />
          <CustomModal modalState={modalState5} />

          <ConsultationRecordingPipHost />

          {/* <ReactQueryDevtools initialIsOpen={true} /> */}
          <Outlet />
        </AppToastProvider>
      </QueryClientProvider>
    </>
  );
}
