import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import Toast from 'react-bootstrap/Toast';

export type AppToastOptions = {
  x?: number;
  y?: number;
};

type AppToastContextValue = (
  message: string,
  options?: AppToastOptions,
) => void;

type AppToastState = {
  message: string;
  x: number;
  y: number;
};

const AppToastContext = createContext<AppToastContextValue>(() => {});

const TOAST_DURATION_MS = 2500;
const TOAST_OFFSET = 12;
const TOAST_ESTIMATED_WIDTH = 320;
const TOAST_ESTIMATED_HEIGHT = 48;

const clampToastPosition = (x: number, y: number) => {
  const maxLeft = Math.max(window.innerWidth - TOAST_ESTIMATED_WIDTH - 8, 8);
  const maxTop = Math.max(window.innerHeight - TOAST_ESTIMATED_HEIGHT - 8, 8);

  return {
    x: Math.min(Math.max(x + TOAST_OFFSET, 8), maxLeft),
    y: Math.min(Math.max(y + TOAST_OFFSET, 8), maxTop),
  };
};

/** 짧은 안내 메시지 toast — 좌표 미지정 시 화면 하단 중앙 */
export function AppToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<AppToastState | null>(null);

  const showToast = useCallback(
    (nextMessage: string, options?: AppToastOptions) => {
      const hasPointerPosition =
        options?.x != null && options?.y != null && !Number.isNaN(options.x);

      if (hasPointerPosition) {
        const position = clampToastPosition(options.x!, options.y!);
        setToast({
          message: nextMessage,
          x: position.x,
          y: position.y,
        });
        return;
      }

      setToast({
        message: nextMessage,
        x: Math.max((window.innerWidth - TOAST_ESTIMATED_WIDTH) / 2, 8),
        y: Math.max(window.innerHeight - 80, 8),
      });
    },
    [],
  );

  return (
    <AppToastContext.Provider value={showToast}>
      {children}
      {toast ? (
        <div
          className="position-fixed z-index-9999"
          style={{
            left: toast.x,
            top: toast.y,
            pointerEvents: 'none',
          }}
        >
          <Toast
            show
            delay={TOAST_DURATION_MS}
            autohide
            bg="dark"
            onClose={() => setToast(null)}
          >
            <Toast.Body className="text-white text-center text-nowrap">
              {toast.message}
            </Toast.Body>
          </Toast>
        </div>
      ) : null}
    </AppToastContext.Provider>
  );
}

export function useAppToast(): AppToastContextValue {
  return useContext(AppToastContext);
}
