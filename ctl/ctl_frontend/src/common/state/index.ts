import { atom } from 'jotai';
import { GetMyForm } from '../../interfaces/내정보';

// spinner
export const isLoading_atom = atom<boolean>(false);
export const globalLoadingAtom = atom<boolean>(false);

// jwt
export const jwtInfo = atom<null | GetMyForm>(null);

// toast 사용법

/*

const showToast = useSetAtom(showToastAtom);

showToast({
      string: '입력하신 전화번호로 인증코드가 전송되었습니다.',
      type: 0, // 0: success, 1: error
  });

이후 아래 코드를 참조해서 파라미터에 삽입하면 끝

* */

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

// toast를 트리거하는 함수용 atom
export const showToastAtom = atom(
  null,
  (get, set, payload: Omit<ToastPayload, 'show'>) => {
    set(toastAtom, { ...payload, show: true });
  },
);
