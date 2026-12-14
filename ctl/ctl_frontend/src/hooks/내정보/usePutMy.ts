import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutMyApiForm } from '../../interfaces/내정보';
import { putMyApi } from '../../apis/내정보';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 내정보 수정
 * PUT /api/my
 * Hook: usePutMy
 */
// @preserve-start
export const usePutMy = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutMyApiForm) => putMyApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getMy'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
