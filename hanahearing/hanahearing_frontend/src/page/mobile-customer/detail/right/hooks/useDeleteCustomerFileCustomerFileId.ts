import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { deleteCustomerFileCustomerFileIdApi } from '../../../../../api/customer';
export const useDeleteCustomerFileCustomerFileId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (customerFileId: number) =>
      deleteCustomerFileCustomerFileIdApi(customerFileId),
    onSuccess: (res) => {
      // Check if response is a success and contains the expected file data
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
        qc.invalidateQueries({ queryKey: ['serviceJourney'] });
        handleModal({
          isOpen: true,
          title: '첨부파일 삭제',
          contents: '첨부파일 삭제에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '첨부파일 삭제',
        contents: res?.data?.message ?? '첨부파일 삭제에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '첨부파일 삭제',
        contents: '첨부파일 삭제에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
