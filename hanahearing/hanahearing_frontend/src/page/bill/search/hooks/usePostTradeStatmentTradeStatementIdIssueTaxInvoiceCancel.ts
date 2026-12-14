import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postTradeStatmentTradeStatementIdIssueTaxInvoiceCancelApi } from '../../../../api/bill/search';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostTradeStatmentTradeStatementIdIssueTaxInvoiceCancel = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (tradeStatementId: number | null) =>
      postTradeStatmentTradeStatementIdIssueTaxInvoiceCancelApi(
        tradeStatementId,
      ),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '거래명세서 세금 발행 취소',
          contents: '거래명세서 세금 발행 취소에 성공하였습니다.',
          type: 'confirm',
          depth: 2,
        });

        qc.invalidateQueries({
          queryKey: ['getBillSpecDetail'],
          exact: false,
        });
        qc.invalidateQueries({
          queryKey: ['getBillSpecList'],
          exact: false,
        });

        return;
      }
      handleModal({
        isOpen: true,
        title: '거래명세서 세금 발행 취소 실패',
        contents:
          res?.data?.message || '거래명세서 세금 발행 취소에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: (error: any) => {
      handleModal({
        isOpen: true,
        title: '거래명세서 세금 발행 취소 실패',
        contents:
          error?.data?.message || '거래명세서 세금 발행 취소에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
