/** 기기 단위 JWT·온보딩 저장 (현재 localStorage, 추후 secure_storage) */

import { syncAuthToNative } from '@/common/bridge/nativeBridge';
import { getCodeFromAccessToken } from '@/common/utils/jwtUtils';

const ACCOUNT_LIST_KEY = 'accountList';
const ACTIVE_INDEX_KEY = 'activeAccountIndex';
const DEVICE_ONBOARDING_KEY = 'deviceOnboarding';
const LEGACY_ONBOARDING_BY_CODE_KEY = 'onboardingByCode';
const LEGACY_STORE_KEY = 'mo_device_store';

export interface AccountTokens {
  accessToken: string;
  refreshToken: string;
}

/** 기기 공통 온보딩 (계정별 분리 없음) */
export interface DeviceOnboarding {
  listeningRecord: boolean;
  fittingGuide: boolean;
}

const DEFAULT_ONBOARDING: DeviceOnboarding = {
  listeningRecord: false,
  fittingGuide: false,
};

const storeListeners = new Set<() => void>();

function notifyNativeAuthSync(tokens?: AccountTokens | null): void {
  const apiBaseUrl = import.meta.env.VITE_SERVER_URL_MOBILE ?? '';
  if (!tokens) {
    syncAuthToNative({ accessToken: null, refreshToken: null, apiBaseUrl });
    return;
  }
  syncAuthToNative({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    apiBaseUrl,
  });
}

function notifyStoreChange(): void {
  storeListeners.forEach((listener) => listener());
}

/** 저장소 변경 구독 */
export function subscribeDeviceStore(listener: () => void): () => void {
  storeListeners.add(listener);
  return () => {
    storeListeners.delete(listener);
  };
}

export function readAccountList(): AccountTokens[] {
  try {
    const raw = localStorage.getItem(ACCOUNT_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (item): item is AccountTokens =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as AccountTokens).accessToken === 'string' &&
          typeof (item as AccountTokens).refreshToken === 'string',
      )
      .map(({ accessToken, refreshToken }) => ({ accessToken, refreshToken }));
  } catch {
    return [];
  }
}

function writeAccountList(list: AccountTokens[]): void {
  localStorage.setItem(ACCOUNT_LIST_KEY, JSON.stringify(list));
  notifyStoreChange();
}

function readActiveAccountIndex(): number {
  const list = readAccountList();
  if (list.length === 0) return -1;

  const raw = localStorage.getItem(ACTIVE_INDEX_KEY);
  const index = raw !== null ? Number(raw) : list.length - 1;
  if (!Number.isInteger(index) || index < 0 || index >= list.length) {
    return list.length - 1;
  }
  return index;
}

function writeActiveAccountIndex(index: number): void {
  if (index < 0) {
    localStorage.removeItem(ACTIVE_INDEX_KEY);
    return;
  }
  localStorage.setItem(ACTIVE_INDEX_KEY, String(index));
}

export function readDeviceOnboarding(): DeviceOnboarding {
  try {
    const raw = localStorage.getItem(DEVICE_ONBOARDING_KEY);
    if (!raw) return { ...DEFAULT_ONBOARDING };
    return { ...DEFAULT_ONBOARDING, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_ONBOARDING };
  }
}

function writeDeviceOnboarding(onboarding: DeviceOnboarding): void {
  localStorage.setItem(DEVICE_ONBOARDING_KEY, JSON.stringify(onboarding));
  notifyStoreChange();
}

/** 활성 계정 앱코드 — JWT에서만 추출 (저장소에 code 미노출) */
export function getActiveCode(): string | null {
  const session = getActiveSession();
  if (!session) return null;
  return getCodeFromAccessToken(session.accessToken);
}

export function getActiveSession(): AccountTokens | null {
  const list = readAccountList();
  const index = readActiveAccountIndex();
  if (index < 0 || index >= list.length) return null;
  return list[index] ?? null;
}

export function getActiveAccessToken(): string | null {
  return getActiveSession()?.accessToken ?? null;
}

function getCodeFromTokens(tokens: AccountTokens): string | null {
  return getCodeFromAccessToken(tokens.accessToken);
}

/** accountList JWT에서 앱코드 목록 추출 */
export function getAllAccountCodes(): string[] {
  return readAccountList()
    .map((item) => getCodeFromTokens(item))
    .filter((code): code is string => !!code);
}

/** 앱코드로 활성 계정 전환 */
export function setActiveAccountByCode(code: string): boolean {
  const list = readAccountList();
  const index = list.findIndex((item) => getCodeFromTokens(item) === code);
  if (index < 0) return false;
  writeActiveAccountIndex(index);
  notifyStoreChange();
  return true;
}

/** OTP 로그인 성공 — accountList에 JWT upsert 후 활성 계정으로 설정 */
export function upsertAccountSession(
  accessToken: string,
  refreshToken: string,
): AccountTokens[] {
  const code = getCodeFromAccessToken(accessToken);
  if (!code) return readAccountList();

  const list = readAccountList().filter(
    (item) => getCodeFromTokens(item) !== code,
  );
  list.push({ accessToken, refreshToken });
  writeAccountList(list);
  writeActiveAccountIndex(list.length - 1);
  notifyNativeAuthSync({ accessToken, refreshToken });
  return list;
}

/** 활성 계정 토큰만 갱신 */
export function updateActiveTokens(
  accessToken: string,
  refreshToken: string,
): AccountTokens[] | null {
  const list = readAccountList();
  const index = readActiveAccountIndex();
  if (index < 0 || index >= list.length) return null;

  const next = [...list];
  next[index] = { accessToken, refreshToken };
  writeAccountList(next);
  notifyNativeAuthSync(next[index]);
  return next;
}

/** 활성 계정 로그아웃 — JWT만 제거, 기기 온보딩은 유지 */
export function logoutActiveAccount(): AccountTokens[] {
  const list = readAccountList();
  const index = readActiveAccountIndex();
  if (index < 0 || index >= list.length) return list;

  const next = list.filter((_, i) => i !== index);
  writeAccountList(next);
  writeActiveAccountIndex(
    next.length > 0 ? Math.min(index, next.length - 1) : -1,
  );
  notifyNativeAuthSync(getActiveSession());
  return next;
}

export function hasActiveAccountSession(): boolean {
  return getActiveSession() !== null;
}

export function setDeviceOnboardingStep(
  step: keyof DeviceOnboarding,
  done: boolean,
): DeviceOnboarding {
  const next = { ...readDeviceOnboarding(), [step]: done };
  writeDeviceOnboarding(next);
  return next;
}

export function isDeviceOnboardingComplete(): boolean {
  const onboarding = readDeviceOnboarding();
  return onboarding.listeningRecord && onboarding.fittingGuide;
}

/** 로그인 온보딩 3단계 완료 — 활성 JWT + 기기 가이드 완료 */
export function isLoginFlowComplete(): boolean {
  return hasActiveAccountSession() && isDeviceOnboardingComplete();
}

/** OTP 로그인 응답 — mo_app_code 완료 시각 기반 기기 온보딩(연습·가이드) 동기화 */
export function applyAccountOnboardingFromServer(result: {
  tutorialEmaCompleted?: boolean;
  tutorialGuideCompleted?: boolean;
}): void {
  if (result.tutorialEmaCompleted) {
    setDeviceOnboardingStep('listeningRecord', true);
  }
  if (result.tutorialGuideCompleted) {
    setDeviceOnboardingStep('fittingGuide', true);
  }
}

/** 기기 초기화 — 계정·온보딩·레거시 저장 전체 삭제 */
export function clearDeviceStore(): void {
  localStorage.removeItem(ACCOUNT_LIST_KEY);
  localStorage.removeItem(ACTIVE_INDEX_KEY);
  localStorage.removeItem(DEVICE_ONBOARDING_KEY);
  localStorage.removeItem(LEGACY_ONBOARDING_BY_CODE_KEY);
  localStorage.removeItem(LEGACY_STORE_KEY);
  localStorage.removeItem('mo_access_token');
  localStorage.removeItem('mo_refresh_token');
  localStorage.removeItem('mo_login_onboarding');
  notifyNativeAuthSync(null);
  notifyStoreChange();
}

function migrateLegacyOnboarding(
  onboardingByCode?: Record<string, DeviceOnboarding>,
): void {
  if (!onboardingByCode) return;

  const merged = Object.values(onboardingByCode).reduce<DeviceOnboarding>(
    (acc, item) => ({
      listeningRecord: acc.listeningRecord || item.listeningRecord,
      fittingGuide: acc.fittingGuide || item.fittingGuide,
    }),
    { ...DEFAULT_ONBOARDING },
  );

  if (merged.listeningRecord || merged.fittingGuide) {
    writeDeviceOnboarding(merged);
  }
}

/** 레거시 저장 포맷 → accountList 마이그레이션 */
export function migrateLegacyTokenKeys(): void {
  localStorage.removeItem('mo_access_token');
  localStorage.removeItem('mo_refresh_token');
  localStorage.removeItem('mo_login_onboarding');

  try {
    const legacyByCodeRaw = localStorage.getItem(LEGACY_ONBOARDING_BY_CODE_KEY);
    if (legacyByCodeRaw) {
      migrateLegacyOnboarding(
        JSON.parse(legacyByCodeRaw) as Record<string, DeviceOnboarding>,
      );
      localStorage.removeItem(LEGACY_ONBOARDING_BY_CODE_KEY);
    }

    const legacyRaw = localStorage.getItem(LEGACY_STORE_KEY);
    if (!legacyRaw) return;

    const legacy = JSON.parse(legacyRaw) as {
      sessions?: Array<{
        code?: string;
        accessToken?: string;
        refreshToken?: string;
      }>;
      activeCode?: string | null;
      onboardingByCode?: Record<string, DeviceOnboarding>;
    };

    const sessions = (legacy.sessions ?? [])
      .filter(
        (s): s is AccountTokens =>
          typeof s.accessToken === 'string' &&
          typeof s.refreshToken === 'string',
      )
      .map(({ accessToken, refreshToken }) => ({ accessToken, refreshToken }));

    if (sessions.length > 0) {
      writeAccountList(sessions);
      const activeCode = legacy.activeCode;
      const activeIndex = activeCode
        ? sessions.findIndex(
            (s) => getCodeFromAccessToken(s.accessToken) === activeCode,
          )
        : sessions.length - 1;
      writeActiveAccountIndex(
        activeIndex >= 0 ? activeIndex : sessions.length - 1,
      );
    }

    migrateLegacyOnboarding(legacy.onboardingByCode);
    localStorage.removeItem(LEGACY_STORE_KEY);
  } catch {
    localStorage.removeItem(LEGACY_STORE_KEY);
    localStorage.removeItem(LEGACY_ONBOARDING_BY_CODE_KEY);
  }
}
