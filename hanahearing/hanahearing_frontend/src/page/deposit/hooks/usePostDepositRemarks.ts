import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostDepositRemarks } from '../interface/deposit';
import { postDepositRemarksApi } from '../../../api/deposit/deposit_management';
import { useModal } from '../../../common/hooks/useModal';

export const usePostDepositRemarks = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PostDepositRemarks[]) => postDepositRemarksApi(data),
    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['getDeposit'],
      });
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: '예치금 비고란이 수정되었습니다!',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message ?? '예치금 비고란 수정에 실패했습니다..',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '예치금 비고란 수정에 실패했습니다..',
        type: 'error',
      });
    },
  });
};
