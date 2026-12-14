import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFranchiseUserMainApi } from '../../../../api/franchise/main';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostFranchiseUserMain = (depth: number = 1) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: { userId: number; franchiseId: number }) =>
      postFranchiseUserMainApi(data),
    onSuccess: (res, variables) => {
      const d = res.data;

      if (d.code === '0000') {
        handleModal({
          isOpen: true,
          title: '대표자 설정',
          contents: '대표자 설정이 완료되었습니다.',
          type: 'confirm',
          depth: depth + 1,
        });

        qc.invalidateQueries({
          queryKey: ['getFranchiseFranchiseIdUsers'],
          exact: false,
        });
      } else {
        handleModal({
          isOpen: true,
          title: '대표자 설정',
          contents: '대표자 설정 중 오류가 발생했습니다.',
          type: 'error',
          depth: depth + 1,
        });
      }
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '대표자 설정',
        contents: '대표자 설정 중 오류가 발생했습니다.',
        type: 'error',
        depth: depth + 1,
      });
    },
  });
};
