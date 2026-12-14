import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postHqInvoiceStatementAllFranchiseApi } from '../../../../api/bill/search';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostHqInvoiceStatementAllFranchise = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      statementMonth,
      remark,
    }: {
      statementMonth: string;
      remark: string;
    }) => postHqInvoiceStatementAllFranchiseApi({ statementMonth, remark }),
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
