import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteInquiryApi } from '../../api/inquiry';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteInquiryDelete = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (inquiryId: number | null) => deleteInquiryApi(inquiryId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.removeQueries({ queryKey: ['getInquiryList'] });
        handleModal({
          isOpen: true,
          contents: '문의 삭제 처리 완료되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            goToNavigation('contact', {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '문의 삭제 처리 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '문의 삭제 처리 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
