import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCustomerCustomerIdMoAppCodeApi } from '../../../../../../api/customer/moAppCode';
import { useModal } from '../../../../../../common/hooks/useModal';

/** 모바일 앱코드 발급 */
export const usePostCustomerMoAppCode = (customerId: number) => {
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => postCustomerCustomerIdMoAppCodeApi(customerId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        queryClient.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
        return;
      }
      handleModal({
        isOpen: true,
        title: '앱코드 발급',
        contents: res?.data?.message ?? '앱코드 발급에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '앱코드 발급',
        contents: '앱코드 발급에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
