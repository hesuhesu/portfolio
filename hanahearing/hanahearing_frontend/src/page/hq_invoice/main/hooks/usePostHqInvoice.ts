import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSurveyApi } from '../../../../api/board/survey';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { PostHqInvoiceApiForm } from '../interface';
import { postHqInvoiceApi } from '../../../../api/hq_invoice';

export const usePostHqInvoice = () => {
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostHqInvoiceApiForm) => postHqInvoiceApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['getHqInvoice'] });
        handleModal({
          isOpen: true,
          title: '청구서 발행',
          contents: '청구서 발행에 성공하였습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '청구서 발행 실패',
        contents: res?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '청구서 발행 실패',
        contents: '청구서 발행에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
