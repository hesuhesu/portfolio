import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postHqInvoiceStatementFranchiseIdApi } from '../../../../api/bill/search';
import { useModal } from '../../../../common/hooks/useModal';
import { PostHqInvoiceStatementFranchiseIdApiForm } from '../../interface/search';

export const usePostHqInvoiceStatementFranchiseId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostHqInvoiceStatementFranchiseIdApiForm) =>
      postHqInvoiceStatementFranchiseIdApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '청구서 생성',
          contents: '청구서 생성에 성공하였습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '청구서 생성 실패',
        contents: res?.data?.message || '청구서 생성에 실패했습니다!',
        type: 'error',
      });
    },
    onError: (error: any) => {
      handleModal({
        isOpen: true,
        title: '청구서 생성 실패',
        contents: error?.data?.message || '청구서 생성에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
