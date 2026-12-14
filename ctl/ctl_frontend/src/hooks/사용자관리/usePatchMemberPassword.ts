import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PatchMemberPasswordApiForm } from '../../interfaces/사용자관리';
import { patchMemberPasswordApi } from '../../apis/사용자관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 비밀번호 초기화
 * PATCH /api/member/password
 * Hook: usePatchMemberPassword
 */
export const usePatchMemberPassword = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PatchMemberPasswordApiForm) =>
      patchMemberPasswordApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
