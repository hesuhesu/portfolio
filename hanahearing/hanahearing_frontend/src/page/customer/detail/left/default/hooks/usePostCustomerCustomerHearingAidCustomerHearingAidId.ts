import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm } from '../interface';
import { useModal } from '../../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../../common/hooks/useGoNavigation';
import { postCustomerCustomerHearingAidCustomerHearingAidIdApi } from '../../../../../../api/customer';

export const usePostCustomerCustomerHearingAidCustomerHearingAidId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (
      data: PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm,
    ) => postCustomerCustomerHearingAidCustomerHearingAidIdApi(data),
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
          title: '보청기 수정',
          contents: '보청기 수정에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '보청기 수정',
        contents: res?.data?.message ?? '보청기 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '보청기 수정',
        contents: '보청기 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
