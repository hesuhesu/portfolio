import { useMutation } from '@tanstack/react-query';
import { deleteCustomerProfilePhotoCustomerIdApi } from '../../../../../../api/customer';
import { useModal } from '../../../../../../common/hooks/useModal';

export const useDeleteCustomerProfilePhotoCustomerId = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (customerId: number) =>
      deleteCustomerProfilePhotoCustomerIdApi(customerId),
    onSuccess: (res) => {
      // Check if response is a success and contains the expected file data
      if (String(res?.data?.code) === '0000') {
        return;
      }
      handleModal({
        isOpen: true,
        title: '고객 프로필 사진 삭제',
        contents: res?.data?.message ?? '고객 프로필 사진 삭제에 실패했습니다.',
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
