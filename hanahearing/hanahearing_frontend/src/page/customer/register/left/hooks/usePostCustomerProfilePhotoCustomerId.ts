import { useMutation } from '@tanstack/react-query';
import { postCustomerProfilePhotoCustomerIdApi } from '../../../../../api/customer';
import { useModal } from '../../../../../common/hooks/useModal';

export const usePostCustomerProfilePhotoCustomerId = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      customerId,
      file,
    }: {
      customerId: number;
      file: File | null | undefined | Blob;
    }) => postCustomerProfilePhotoCustomerIdApi(customerId, file),
    onError: () => {
      handleModal({
        isOpen: true,
        title: '사진 등록',
        contents: '사진 등록에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
