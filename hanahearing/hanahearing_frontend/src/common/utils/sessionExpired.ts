import axios from 'axios';
import { getDefaultStore } from 'jotai';
import { modal_state_atom1 } from '../component/modal/state';
import { jwtInfo } from '../state';

let sessionExpiredHandled = false;

/** 로그인 성공 시 재호출 가능하도록 */
export function resetSessionExpiredGuard(): void {
  sessionExpiredHandled = false;
}

/** reissue 실패·세션 만료 — 모달 1회 + 토큰 정리 */
export function handleSessionExpired(message?: string): void {
  if (sessionExpiredHandled) {
    return;
  }
  sessionExpiredHandled = true;

  localStorage.removeItem('hanahearing_accessToken');
  localStorage.removeItem('hanahearing_refreshToken');

  const store = getDefaultStore();
  store.set(jwtInfo, null);

  const publicUrl = process.env.PUBLIC_URL ?? '';
  const contents =
    message?.trim() ||
    '로그인 유효시간이 만료되었습니다. 다시 로그인 해주세요.';

  store.set(modal_state_atom1, {
    isOpen: true,
    title: '접근 오류',
    contents,
    type: 'error',
    closeAction() {
      sessionExpiredHandled = false;
      window.location.replace(`${publicUrl}/login`);
    },
  });
}

export function getReissueErrorMessage(error: unknown): string | undefined {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    return data?.message;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return undefined;
}
