import {
  hasActiveAccountSession,
  isLoginFlowComplete,
  readDeviceOnboarding,
  setDeviceOnboardingStep,
  subscribeDeviceStore,
  type DeviceOnboarding,
} from '@/common/utils/deviceStore';

export type { DeviceOnboarding as LoginOnboardingState };

const onboardingListeners = new Set<() => void>();

function notifyLoginOnboardingChange(): void {
  onboardingListeners.forEach((listener) => listener());
}

/** @deprecated deviceStore.subscribeDeviceStore 사용 — 하위 호환 */
export function subscribeLoginOnboarding(listener: () => void): () => void {
  onboardingListeners.add(listener);
  const unsubDevice = subscribeDeviceStore(() => {
    notifyLoginOnboardingChange();
    listener();
  });
  return () => {
    onboardingListeners.delete(listener);
    unsubDevice();
  };
}

export interface LoginOnboardingView {
  otp: boolean;
  listeningRecord: boolean;
  fittingGuide: boolean;
}

function toView(onboarding: DeviceOnboarding): LoginOnboardingView {
  return {
    otp: hasActiveAccountSession(),
    listeningRecord: onboarding.listeningRecord,
    fittingGuide: onboarding.fittingGuide,
  };
}

/** 로그인 온보딩 상태 (OTP=활성 JWT, 가이드=기기 공통) */
export function readLoginOnboarding(): LoginOnboardingView {
  return toView(readDeviceOnboarding());
}

/** 청취·착용 단계 저장 (기기 공통) */
export function setLoginOnboardingStep(
  step: keyof DeviceOnboarding,
  done: boolean,
): LoginOnboardingView {
  const next = setDeviceOnboardingStep(step, done);
  notifyLoginOnboardingChange();
  return toView(next);
}

export function isLoginOnboardingComplete(): boolean {
  return isLoginFlowComplete();
}

/** @deprecated logoutActiveAccount 사용 */
export function clearLoginOnboarding(): void {
  notifyLoginOnboardingChange();
}
