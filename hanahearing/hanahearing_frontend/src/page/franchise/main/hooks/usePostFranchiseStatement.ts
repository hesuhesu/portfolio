import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFranchiseStatement } from '../../../../api/franchise/main';
import { useModal } from '../../../../common/hooks/useModal';
import { PostFranchiseStatementApiForm } from '../../interface/main';

export const usePostFranchiseStatement = (depth: number = 1) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostFranchiseStatementApiForm) =>
      postFranchiseStatement(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '명세서 정보 관리',
          contents: '명세서 정보 관리 수정 완료',
          type: 'confirm',
          depth: depth + 1,
        });
        resetModal(depth);
        return;
      }
      handleModal({
        isOpen: true,
        title: '명세서 정보 관리',
        contents: res?.data?.message
          ? res?.data?.message
          : '명세서 정보 관리 수정 실패.',
        type: 'error',
        depth: depth + 1,
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '명세서 정보 관리',
        contents: '명세서 정보 관리 수정 실패.',
        type: 'error',
        depth: depth + 1,
      });
    },
  });
};
