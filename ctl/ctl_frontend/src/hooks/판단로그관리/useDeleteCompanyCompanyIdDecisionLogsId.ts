import { useMutation } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdDecisionLogsIdApiForm } from '../../interfaces/판단로그관리';
import { deleteCompanyCompanyIdDecisionLogsIdApi } from '../../apis/판단로그관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 판단로그 삭제
 * DELETE /api/company/{companyId}/decision-logs/{id}
 * Hook: useDeleteCompanyCompanyIdDecisionLogsId
 */
export const useDeleteCompanyCompanyIdDecisionLogsId = (depth: number = 8) => {
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: DeleteCompanyCompanyIdDecisionLogsIdApiForm) =>
      deleteCompanyCompanyIdDecisionLogsIdApi(data),

    onSuccess: (res) => {
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
