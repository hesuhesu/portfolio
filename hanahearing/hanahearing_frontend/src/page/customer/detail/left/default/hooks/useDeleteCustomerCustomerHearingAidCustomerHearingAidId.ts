import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCustomerCustomerHearingAidCustomerHearingAidIdApi } from '../../../../../../api/customer';
import { useModal } from '../../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../../common/hooks/useGoNavigation';

export const useDeleteCustomerCustomerHearingAidCustomerHearingAidId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (customerHearingAidId: number) =>
      deleteCustomerCustomerHearingAidCustomerHearingAidIdApi(
        customerHearingAidId,
      ),
    onSuccess: (res) => {
      // Check if response is a success and contains the expected file data
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId'],
        });
        qc.invalidateQueries({
          queryKey: ['getCustomerMiddleCard'],
        });
        handleModal({
          isOpen: true,
          title: '보청기 삭제',
          contents: '보청기 삭제에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '보청기 삭제',
        contents: res?.data?.message ?? '보청기 삭제에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '보청기 삭제',
        contents: '보청기 삭제에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
