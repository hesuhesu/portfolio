import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyCompanyIdRulesDangerDegreesApiForm } from '../../interfaces/룰관리';
import { putCompanyCompanyIdRulesDangerDegreesApi } from '../../apis/룰관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 업체 위험도 등급 저장
 * PUT /api/company/{companyId}/rules/danger-degrees
 * Hook: usePutCompanyCompanyIdRulesDangerDegrees
 */
// @preserve-start
export const usePutCompanyCompanyIdRulesDangerDegrees = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdRulesDangerDegreesApiForm) =>
      putCompanyCompanyIdRulesDangerDegreesApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['getCompanyCompanyIdRulesDangerDegrees'],
      });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
