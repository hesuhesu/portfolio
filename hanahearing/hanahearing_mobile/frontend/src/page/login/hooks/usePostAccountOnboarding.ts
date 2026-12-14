import {
  postAccountTutorialEmaApi,
  postAccountTutorialGuideApi,
} from '@/api/auth';
import type { DeviceOnboarding } from '@/common/utils/deviceStore';

/** 연습·가이드 완료 — DB mo_app_code 타임스탬프 기록 */
export async function completeOnboardingStep(
  step: keyof DeviceOnboarding,
): Promise<string | null> {
  const api =
    step === 'listeningRecord'
      ? postAccountTutorialEmaApi
      : postAccountTutorialGuideApi;

  const res = await api();
  if (res?.code !== '0000') {
    return res?.message ?? '완료 처리에 실패했습니다.';
  }

  return null;
}
