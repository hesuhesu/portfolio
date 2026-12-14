import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdRulesIdApiForm } from '../../interfaces/룰관리';
import { deleteCompanyCompanyIdRulesIdApi } from '../../apis/룰관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 룰 단일 삭제
 * DELETE /api/company/{companyId}/rules/{id}
 * Hook: useDeleteCompanyCompanyIdRulesId
 */
// @preserve-start
export const useDeleteCompanyCompanyIdRulesId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: DeleteCompanyCompanyIdRulesIdApiForm) =>
      deleteCompanyCompanyIdRulesIdApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdRules'] });
      qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdRulesId'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
