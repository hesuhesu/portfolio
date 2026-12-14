import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostMemberApiForm } from '../../interfaces/사용자관리';
import { postMemberApi } from '../../apis/사용자관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 사용자 추가
 * POST /api/member
 * Hook: usePostMember
 */
// @preserve-start
export const usePostMember = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostMemberApiForm) => postMemberApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getMember'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
