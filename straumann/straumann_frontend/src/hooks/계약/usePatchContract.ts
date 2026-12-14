import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchContractApi } from '../../apis/계약';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PatchContractApiForm } from '../../interfaces/계약';

export const usePatchContract = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PatchContractApiForm) => patchContractApi(data),

    onSuccess: (res, variable) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [''] });
        handleModal({
          isOpen: true,
          contents: '계약이 수정되었습니다.',
          type: 'alert',
          depth,
          closeAction: () =>
            goToNavigation(
              `contract/management/detail/${variable.id}`,
              {},
              false,
            ),
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '계약 수정 중 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '계약 수정 중 오류가 발생했습니다.  ',
        type: 'alert',
        depth,
      });
    },
  });
};
