import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFranchiseFranchiseIdSttKeyApi } from '../../../../api/franchise/main';
import { useModal } from '../../../../common/hooks/useModal';
import { PostFranchiseFranchiseIdSttKeyApiForm } from '../../interface/main';

export const usePostFranchiseFranchiseIdSttKey = () => {
  const { handleModal, resetModal } = useModal();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: PostFranchiseFranchiseIdSttKeyApiForm) =>
      postFranchiseFranchiseIdSttKeyApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        // 상담 LLM 탭 가용성·모달 폼이 같은 쿼리를 씀
        void queryClient.invalidateQueries({
          queryKey: ['getFranchiseFranchiseIdSttKey', variables.franchiseId],
        });
        handleModal({
          isOpen: true,
          title: '정보 수정',
          contents: 'STT 키 정보가 반영되었습니다!',
          type: 'confirm',
          depth: 2,
        });
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '정보 수정',
        contents: res?.data?.message ?? 'STT 키 정보 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '정보 수정',
        contents: 'STT 키 정보 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
