import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postHqInvoiceHqInvoiceIdApi } from '../../../../api/hq_invoice';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { PostHqInvoiceHqInvoiceIdApiForm } from '../interface';

export const usePostHqInvoiceHqInvoiceId = () => {
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostHqInvoiceHqInvoiceIdApiForm) =>
      postHqInvoiceHqInvoiceIdApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getHqInvoice'] });
        handleModal({
          isOpen: true,
          title: '청구서 수정',
          contents: '청구서 수정에 성공하였습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '청구서 수정 실패',
        contents: res?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '청구서 수정 실패',
        contents: '청구서 수정에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
