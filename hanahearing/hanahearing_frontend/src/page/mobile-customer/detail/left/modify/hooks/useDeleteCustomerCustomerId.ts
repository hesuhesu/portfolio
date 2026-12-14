import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../../common/hooks/useGoNavigation';
import { deleteCustomerCustomerIdApi } from '../../../../../../api/customer';

export const useDeleteCustomerCustomerId = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (customerId: number) => deleteCustomerCustomerIdApi(customerId),
    onSuccess: (res) => {
      // Check if response is a success and contains the expected file data
      if (String(res?.data?.code) === '0000') {
        goToNavigation('customer/management', {}, true);
        return;
      }
      handleModal({
        isOpen: true,
        title: '고객 삭제',
        contents: res?.data?.message ?? '고객 삭제에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '고객 삭제',
        contents: '고객 삭제에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
