import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../../common/hooks/useGoNavigation';
import { postCustomerSignCustomerIdApi } from '../../../../../../api/customer';

export const usePostCustomerSignCustomerId = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: ({
      customerId,
      file,
      requireAgree,
      optional1Agree,
      optional2Agree,
    }: {
      customerId: number;
      file: File;
      requireAgree?: 'Y' | 'N';
      optional1Agree?: 'Y' | 'N';
      optional2Agree?: 'Y' | 'N';
    }) =>
      postCustomerSignCustomerIdApi(customerId, file, {
        requireAgree,
        optional1Agree,
        optional2Agree,
      }),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId'],
        });
        qc.invalidateQueries({
          queryKey: ['serviceJourney'],
        });
        handleModal({
          isOpen: true,
          title: '개인정보 동의 서명',
          contents: '개인정보 동의 서명에 성공했습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '개인정보 동의 서명',
        contents: res?.data?.message ?? '개인정보 동의 서명에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '개인정보 동의 서명',
        contents: '개인정보 동의 서명에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
