import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type AppToastContextValue = (message: string) => void;

const AppToastContext = createContext<AppToastContextValue>(() => {});

const TOAST_DURATION_MS = 2500;

/** 전역 toast — 퍼블 `.toast_msg` 스타일 */
export function AppToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const showToast = useCallback((nextMessage: string) => {
    if (hideTimerRef.current != null) {
      window.clearTimeout(hideTimerRef.current);
    }
    setMessage(nextMessage);
    hideTimerRef.current = window.setTimeout(() => {
      setMessage(null);
      hideTimerRef.current = null;
    }, TOAST_DURATION_MS);
  }, []);

  return (
    <AppToastContext.Provider value={showToast}>
      {children}
      {message ? (
        <div className="toast_msg blue" role="status" aria-live="polite">
          <p className="toast_text">{message}</p>
        </div>
      ) : null}
    </AppToastContext.Provider>
  );
}

export function useAppToast(): AppToastContextValue {
  return useContext(AppToastContext);
}
