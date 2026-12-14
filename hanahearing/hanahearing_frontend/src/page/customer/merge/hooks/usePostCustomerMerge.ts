import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { postCustomerMergeApi } from '../../../../api/customer/merge';

export const usePostCustomerMerge = (string: string = '처리되었습니다.') => {
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      representativeId,
      list,
    }: {
      representativeId: number | null;
      list: number[];
    }) => postCustomerMergeApi(representativeId, list),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getCustomerMergeFranchiseId'] });
        if (string) {
          resetModal(1);
          handleModal({
            isOpen: true,
            title: '고객 병합',
            contents: string,
            type: 'confirm',
          });
        }
        return;
      }
      handleModal({
        isOpen: true,
        title: '고객 병합',
        contents: res?.data?.message ?? '고객 병합에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '고객 병합',
        contents: '고객 병합에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
