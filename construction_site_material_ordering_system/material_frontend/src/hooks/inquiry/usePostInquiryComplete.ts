import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postInquiryCompleteApi } from '../../api/inquiry';
import { useModal } from '../../common/hooks/useModal';

export const usePostInquiryComplete = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (inquiryId: number | null) => postInquiryCompleteApi(inquiryId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.removeQueries({ queryKey: ['getInquiryList'] });
        handleModal({
          isOpen: true,
          contents: '문의 확인 처리되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '문의 확인 처리 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '문의 확인 처리 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
