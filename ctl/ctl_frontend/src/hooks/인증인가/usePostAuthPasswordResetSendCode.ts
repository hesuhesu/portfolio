import { useMutation } from '@tanstack/react-query';
import { postAuthPasswordResetSendCodeApi } from '../../apis/인증인가';
import { useModal } from '../../common/hooks/useModal';

export type PasswordResetSendCodeHookOptions = {
  depth?: number;
  /** 발송 성공(0000) 후 UI 후처리 — 타이머 시작 등 */
  onCodeSent?: () => void;
};

/**
 * 비밀번호 재설정 — 인증번호 발송
 * POST /api/auth/password-reset/send-code
 */
// @preserve-start
export const usePostAuthPasswordResetSendCode = (
  options: PasswordResetSendCodeHookOptions = {},
) => {
  const depth = options.depth ?? 1;
  const { errorModal } = useModal();

  return useMutation({
    mutationFn: postAuthPasswordResetSendCodeApi,
    onSuccess: (res) => {
      if (res?.data?.code !== '0000') {
        errorModal(
          (res?.data as { message?: string })?.message ??
            '인증번호 발송에 실패했습니다.',
          depth,
        );
        return;
      }
      options.onCodeSent?.();
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '인증번호 발송에 실패했습니다.', depth);
    },
  });
};
// @preserve-end
