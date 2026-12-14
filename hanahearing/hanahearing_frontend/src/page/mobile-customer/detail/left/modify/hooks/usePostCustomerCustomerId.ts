import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCustomerCustomerIdApiForm } from '../interface';
import { useModal } from '../../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../../common/hooks/useGoNavigation';
import { postCustomerCustomerIdApi } from '../../../../../../api/customer';

export const usePostCustomerCustomerId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostCustomerCustomerIdApiForm) =>
      postCustomerCustomerIdApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        const id = variables.customerId;
        if (id != null && id > 0) {
          qc.invalidateQueries({ queryKey: ['serviceJourney'] });
        }
        handleModal({
          isOpen: true,
          title: '고객 수정',
          contents: '고객 수정에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '고객 수정',
        contents: res?.data?.message ?? '고객 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '고객 수정',
        contents: '고객 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
