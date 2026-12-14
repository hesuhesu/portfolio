import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostPostpaidPayOffPostpaidApiForm } from '../interface/post_deposit';
import { postPostpaidPayOffPostpaidApi } from '../../../api/deposit/post_deposit_management';
import { useModal } from '../../../common/hooks/useModal';

export const usePostPostpaidPayOffPostpaid = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PostPostpaidPayOffPostpaidApiForm) =>
      postPostpaidPayOffPostpaidApi(data),
    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['getPostpaidFranchiseId'],
      });
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '결제 완료',
          contents: '후입금 결제 처리가 완료되었습니다!',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '결제 실패',
        contents: res?.data?.message ?? '후입금 결제 처리에 실패했습니다..',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '결제 실패',
        contents: '후입금 결제 처리에 실패했습니다..',
        type: 'error',
      });
    },
  });
};
