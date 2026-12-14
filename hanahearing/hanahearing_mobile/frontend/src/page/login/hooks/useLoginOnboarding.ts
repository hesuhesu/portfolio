import { useCallback, useEffect, useState } from 'react';
import {
  readLoginOnboarding,
  setLoginOnboardingStep,
  subscribeLoginOnboarding,
  type LoginOnboardingView,
} from '../loginOnboarding';
import type { DeviceOnboarding } from '@/common/utils/deviceStore';

/** 로그인 온보딩 3단계 상태 (기기 저장소 동기화) */
export function useLoginOnboarding() {
  const [state, setState] = useState<LoginOnboardingView>(readLoginOnboarding);

  const refresh = useCallback(() => {
    setState(readLoginOnboarding());
  }, []);

  useEffect(() => {
    refresh();
    return subscribeLoginOnboarding(refresh);
  }, [refresh]);

  const updateStep = useCallback(
    (step: keyof DeviceOnboarding, done: boolean) => {
      const next = setLoginOnboardingStep(step, done);
      setState(next);
      return next;
    },
    [],
  );

  return {
    state,
    updateStep,
    refresh,
    isComplete: state.otp && state.listeningRecord && state.fittingGuide,
  };
}
