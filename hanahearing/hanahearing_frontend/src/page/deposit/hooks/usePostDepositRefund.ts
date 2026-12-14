import { useModal } from '../../../common/hooks/useModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postDepositRefundApi } from '../../../api/deposit/deposit_management';

export default function usePostDepositRefund() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      franchiseId: number;
      transferAmount: string | number;
    }) => postDepositRefundApi(data),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          contents: '출금이 완료되었습니다.',
          type: 'confirm',
        });
      } else {
        handleModal({
          isOpen: true,
          contents: data.message,
          type: 'error',
          depth: 3,
        });
      }
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        contents: error.message,
        type: 'error',
        depth: 3,
      });
    },
    onSettled: () => {
      qc.invalidateQueries({
        queryKey: ['getDeposit'],
        exact: false,
      });
    },
  });
}
