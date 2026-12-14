import {
  clearDeviceStore,
  getActiveAccessToken,
  getActiveSession,
  migrateLegacyTokenKeys,
} from '@/common/utils/deviceStore';

migrateLegacyTokenKeys();

/** 활성 계정에 액세스 토큰이 있으면 로그인 상태 */
export function isLoggedIn(): boolean {
  return !!getActiveAccessToken();
}

/** 기기 초기화 — 저장된 계정·온보딩 전부 삭제 */
export function clearSession(): void {
  clearDeviceStore();
}

export { getActiveSession };
