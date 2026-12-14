import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postInquiryApi } from '../../api/inquiry';
import { useModal } from '../../common/hooks/useModal';
import { PostInquiryApiForm } from '../../interface/inquiry';

export const usePostInquiry = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostInquiryApiForm) => postInquiryApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '이대리에게\n 전달이 완료되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            resetModal(1);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '문의 작성 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '문의 작성 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
