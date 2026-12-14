import { useMutation, useQueryClient } from '@tanstack/react-query';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { PostHqInvoiceTaxReIssueHqInvoiceIdApiForm } from '../interface';
import { postHqInvoiceTaxReIssueHqInvoiceIdApi } from '../../../../api/hq_invoice';

export const usePostHqInvoiceTaxReIssueHqInvoiceId = () => {
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostHqInvoiceTaxReIssueHqInvoiceIdApiForm) =>
      postHqInvoiceTaxReIssueHqInvoiceIdApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getHqInvoice'] });
        handleModal({
          isOpen: true,
          title: '세금 계산서 발행',
          contents: '세금 계산서 재발행에 성공하였습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '세금 계산서 발행',
        contents: res?.data?.message || '세금 계산서 재발행에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '세금 계산서 재발행 실패',
        contents: '세금 계산서 재발행에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
