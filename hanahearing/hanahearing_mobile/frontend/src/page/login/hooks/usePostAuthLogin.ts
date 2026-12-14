import { useMutation } from '@tanstack/react-query';
import { postAuthLoginApi } from '@/api/auth';
import {
  applyAccountOnboardingFromServer,
  upsertAccountSession,
} from '@/common/utils/deviceStore';

/** OTP 로그인 — 성공 시 accountList에 JWT 저장·서버 온보딩 상태 반영 */
export const usePostAuthLogin = (
  onSuccess?: () => void,
  onError?: (message: string) => void,
) =>
  useMutation({
    mutationFn: (otp: string) => postAuthLoginApi({ otp }),
    onSuccess: (res) => {
      if (res?.code === '0000' && res.result?.accessToken && res.result.refreshToken) {
        upsertAccountSession(res.result.accessToken, res.result.refreshToken);
        applyAccountOnboardingFromServer({
          tutorialEmaCompleted: res.result.tutorialEmaCompleted,
          tutorialGuideCompleted: res.result.tutorialGuideCompleted,
        });
        onSuccess?.();
        return;
      }
      onError?.(res?.message ?? '인증에 실패했습니다.');
    },
    onError: () => {
      onError?.('인증에 실패했습니다.');
    },
  });
