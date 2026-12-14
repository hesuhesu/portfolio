import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyIdApiForm } from '../../interfaces/업체관리';
import { deleteCompanyIdApi } from '../../apis/업체관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 업체 삭제
 * DELETE /api/company/{id}
 * Hook: useDeleteCompanyId
 */
// @preserve-start
export const useDeleteCompanyId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: DeleteCompanyIdApiForm) => deleteCompanyIdApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getCompany'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
