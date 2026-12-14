import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFranchiseFranchiseIdAligoApi } from '../../../../api/franchise/main';
import { useModal } from '../../../../common/hooks/useModal';
import { PostFranchiseFranchiseIdAligoApiForm } from '../../interface/main';

export const usePostFranchiseFranchiseIdAligo = () => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostFranchiseFranchiseIdAligoApiForm) =>
      postFranchiseFranchiseIdAligoApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '정보 수정',
          contents: '알리고 정보가 반영되었습니다!',
          type: 'confirm',
          depth: 2,
        });
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '정보 수정',
        contents: res?.data?.message ?? '알리고 정보 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '정보 수정',
        contents: '알리고 정보 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
