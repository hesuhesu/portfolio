import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCustomerCustomerHearingAidApiForm } from '../interface';
import { useModal } from '../../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../../common/hooks/useGoNavigation';
import { postCustomerCustomerHearingAidApi } from '../../../../../../api/customer';

export const usePostCustomerCustomerHearingAid = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostCustomerCustomerHearingAidApiForm) =>
      postCustomerCustomerHearingAidApi(data),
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
          title: '보청기 등록',
          contents: '보청기 등록에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '보청기 등록',
        contents: res?.data?.message ?? '보청기 등록에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '보청기 등록',
        contents: '보청기 등록에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
