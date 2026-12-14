import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFranchiseUserApi } from '../../../../api/franchise/main';
import { PostFranchiseUserApiForm } from '../../interface/main';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostFranchiseUser = (depth: number = 1) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostFranchiseUserApiForm) => postFranchiseUserApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getFranchiseFranchiseIdUsers', variables.franchiseId],
        });
        handleModal({
          isOpen: true,
          title: '계정 추가',
          contents: '본부용 계정 추가 완료.',
          type: 'confirm',
          depth: depth + 1,
        });
        resetModal(depth);
        return;
      }
      handleModal({
        isOpen: true,
        title: '계정 추가',
        contents: res?.data?.message
          ? res?.data?.message
          : '본부용 계정 추가 실패.',
        type: 'error',
        depth: depth + 1,
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '계정 추가',
        contents: '본부용 계정 추가 실패.',
        type: 'error',
        depth: depth + 1,
      });
    },
  });
};
