import { useMutation } from '@tanstack/react-query';
import { postAuthPasswordResetVerifyCodeApi } from '../../apis/인증인가';

export type PasswordResetVerifyCodeHookOptions = {
  /** 인증 성공(0000) 후 UI 후처리 — step 전환 등 */
  onVerified?: () => void;
  /** 인증 실패·네트워크 오류 — 인라인 폼 에러 등 (모달 없음) */
  onVerifyFailed?: () => void;
};

/**
 * 비밀번호 재설정 — 인증번호 확인
 * POST /api/auth/password-reset/verify-code
 */
// @preserve-start
export const usePostAuthPasswordResetVerifyCode = (
  options: PasswordResetVerifyCodeHookOptions = {},
) => {
  return useMutation({
    mutationFn: postAuthPasswordResetVerifyCodeApi,
    onSuccess: (res) => {
      if (res?.data?.code !== '0000') {
        options.onVerifyFailed?.();
        return;
      }
      options.onVerified?.();
    },
    onError: () => {
      options.onVerifyFailed?.();
    },
  });
};
// @preserve-end
