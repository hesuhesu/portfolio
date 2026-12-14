import { useMutation } from '@tanstack/react-query';
import { postCustomerApi } from '../../../../../api/customer';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { PostCustomerApiForm } from '../interface';

export const usePostCustomer = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostCustomerApiForm) => postCustomerApi(data),
    onSuccess: (res) => {
      // Check if response is a success and contains the expected file data
      if (String(res?.data?.code) === '0000') {
        goToNavigation('customer/management', {}, true);
        return;
      }
      handleModal({
        isOpen: true,
        title: '고객 등록',
        contents: res?.data?.message ?? '고객 등록에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '고객 등록',
        contents: '고객 등록에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
