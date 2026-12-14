import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdDecisionLogsIdApiForm } from '../../interfaces/특이사항(판단로그)관리';
import { deleteCompanyCompanyIdDecisionLogsIdApi } from '../../apis/특이사항(판단로그)관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 판단로그 삭제
 * DELETE /api/company/{companyId}/decision-logs/{id}
 * Hook: useDeleteCompanyCompanyIdDecisionLogsId
 */
export const useDeleteCompanyCompanyIdDecisionLogsId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: DeleteCompanyCompanyIdDecisionLogsIdApiForm) =>
      deleteCompanyCompanyIdDecisionLogsIdApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
