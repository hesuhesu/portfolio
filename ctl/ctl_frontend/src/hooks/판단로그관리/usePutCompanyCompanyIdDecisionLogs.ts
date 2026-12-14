import { useMutation } from '@tanstack/react-query';
import { PutCompanyCompanyIdDecisionLogsApiForm } from '../../interfaces/판단로그관리';
import { putCompanyCompanyIdDecisionLogsApi } from '../../apis/판단로그관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 판단로그 수정
 * PUT /api/company/{companyId}/decision-logs
 * Hook: usePutCompanyCompanyIdDecisionLogs
 */
export const usePutCompanyCompanyIdDecisionLogs = (depth: number = 8) => {
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdDecisionLogsApiForm) =>
      putCompanyCompanyIdDecisionLogsApi(data),

    onSuccess: (res) => {
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
