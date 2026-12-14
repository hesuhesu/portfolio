import { useMutation } from '@tanstack/react-query';
import { PostCompanyCompanyIdDecisionLogsApiForm } from '../../interfaces/판단로그관리';
import { postCompanyCompanyIdDecisionLogsApi } from '../../apis/판단로그관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 판단로그 등록
 * POST /api/company/{companyId}/decision-logs
 * Hook: usePostCompanyCompanyIdDecisionLogs
 */
export const usePostCompanyCompanyIdDecisionLogs = (depth: number = 8) => {
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdDecisionLogsApiForm) =>
      postCompanyCompanyIdDecisionLogsApi(data),

    onSuccess: (res) => {
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
