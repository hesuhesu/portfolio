import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutMemberApiForm } from '../../interfaces/사용자관리';
import { putMemberApi } from '../../apis/사용자관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 사용자 세부정보 수정
 * PUT /api/member
 * Hook: usePutMember
 */
// @preserve-start
export const usePutMember = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutMemberApiForm) => putMemberApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getMember'] });
      qc.invalidateQueries({ queryKey: ['getMemberDetail'] });
      // qc.invalidateQueries({ queryKey: ['getMy'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
