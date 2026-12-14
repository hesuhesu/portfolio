import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdPartMastersIdApiForm } from '../../interfaces/파트마스터관리';
import { deleteCompanyCompanyIdPartMastersIdApi } from '../../apis/파트마스터관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 파트마스터 삭제
 * DELETE /api/company/{companyId}/part-masters/{id}
 * Hook: useDeleteCompanyCompanyIdPartMastersId
 */
export const useDeleteCompanyCompanyIdPartMastersId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: DeleteCompanyCompanyIdPartMastersIdApiForm) =>
      deleteCompanyCompanyIdPartMastersIdApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
