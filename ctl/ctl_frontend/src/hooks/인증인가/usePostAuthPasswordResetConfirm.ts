import { useMutation } from '@tanstack/react-query';
import { postAuthPasswordResetConfirmApi } from '../../apis/인증인가';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 비밀번호 재설정 — 새 비밀번호 저장
 * POST /api/auth/password-reset/confirm
 */
// @preserve-start
export const usePostAuthPasswordResetConfirm = (depth: number = 1) => {
  const { handleModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: postAuthPasswordResetConfirmApi,
    onSuccess: (res) => {
      if (res?.data?.code !== '0000') {
        errorModal(
          (res?.data as { message?: string })?.message ??
            '비밀번호 변경에 실패했습니다.',
          depth,
        );
        return;
      }

      handleModal({
        isOpen: true,
        contents: '비밀번호가 성공적으로 변경되었습니다.',
        type: 'alert',
        depth,
        closeAction: () => {
          goToNavigation('login', {}, true);
        },
      });
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '비밀번호 변경에 실패했습니다.', depth);
    },
  });
};
// @preserve-end
