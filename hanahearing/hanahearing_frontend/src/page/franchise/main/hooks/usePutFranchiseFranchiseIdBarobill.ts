import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFranchiseFranchiseIdBarobillApi } from '../../../../api/franchise/main';
import { PutFranchiseFranchiseIdBarobill } from '../../interface/main';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutFranchiseFranchiseIdBarobill = () => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PutFranchiseFranchiseIdBarobill) =>
      putFranchiseFranchiseIdBarobillApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '정보 수정',
          contents: '바로빌 정보가 반영되었습니다!',
          type: 'confirm',
          depth: 2,
        });
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '정보 수정',
        contents: res?.data?.message ?? '바로빌 정보 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '정보 수정',
        contents: '바로빌 정보 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
