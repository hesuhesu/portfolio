import { atom } from 'jotai';

/** GET /api/my 연동 전 스캐폴드용 JWT 상태 */
export type JwtInfo = Record<string, unknown> | null;

export const isLoading_atom = atom<boolean>(false);
export const globalLoadingAtom = atom<boolean>(false);
export const jwtInfo = atom<JwtInfo>(null);

export type ToastPayload = {
  title?: string;
  string: string;
  type?: number;
  size?: string;
  delay?: number;
  show: boolean;
};

export const toastAtom = atom<ToastPayload>({
  title: '',
  string: '',
  type: 0,
  size: 'lg',
  delay: 3000,
  show: false,
});

export const showToastAtom = atom(
  null,
  (get, set, payload: Omit<ToastPayload, 'show'>) => {
    set(toastAtom, { ...payload, show: true });
  },
);
