import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { globalLoadingAtom } from '../../state';
import Spinner from './Spinner';

const MIN_DISPLAY_MS = 300;

const GlobalLoading = () => {
  const isFetching = useIsFetching({
    predicate: (query) => query.meta?.showSpinner !== false,
  });
  const isMutating = useIsMutating({
    predicate: (mutation) => mutation.options.meta?.showSpinner !== false,
  });
  const manualLoading = useAtomValue(globalLoadingAtom);

  const isLoading = isFetching > 0 || isMutating > 0 || manualLoading;

  const [showSpinner, setShowSpinner] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isLoading) {
      setShowSpinner(true);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      return;
    }

    // 최소 표시 시간 보장
    timerRef.current = setTimeout(() => {
      setShowSpinner(false);
      timerRef.current = null;
    }, MIN_DISPLAY_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isLoading]);

  return showSpinner ? <Spinner fullscreen /> : null;
};

export default GlobalLoading;
