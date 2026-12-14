import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postContractApi } from '../../apis/계약';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostContractApiForm } from '../../interfaces/계약';

export const usePostContract = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PostContractApiForm) => postContractApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [''] });
        handleModal({
          isOpen: true,
          contents: '계약이 등록되었습니다.',
          type: 'alert',
          depth,
          closeAction: () => {
            goToNavigation(
              `contract/management/detail/${res?.data?.result?.contractId}`,
              {},
              true,
            );
          },
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '계약 등록 중 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '계약 등록 중 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
