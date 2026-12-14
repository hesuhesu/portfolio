import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postInquiryApi } from '../../../../../api/inquiry';
import { useModal } from '../../../../../common/hooks/useModal';
import { InquiryType } from '../interface';

export default function usePostCustomerMiddleInquiry(customerId: string) {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();
  const { mutateAsync } = useMutation({
    mutationFn: (param: InquiryType) => postInquiryApi(customerId, param),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['useGetCustomerConsult'] });
      if (String(res?.data?.code) === '0000') {
        return;
      }
      handleModal({
        isOpen: true,
        title: 'AI 상담 실패',
        contents: res?.data?.message ?? 'AI 상담에 실패했습니다.',
        type: 'error',
      });
    },
    onError: (error: any) => {
      handleModal({
        isOpen: true,
        title: 'AI 상담 실패',
        contents: 'AI 상담에 실패했습니다.',
        type: 'error',
      });
    },
  });

  return { mutateAsync };
}
