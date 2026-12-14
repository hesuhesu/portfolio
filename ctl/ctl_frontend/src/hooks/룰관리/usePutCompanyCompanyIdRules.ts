import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyCompanyIdRulesApiForm } from '../../interfaces/룰관리';
import { putCompanyCompanyIdRulesApi } from '../../apis/룰관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 룰 단일 수정
 * PUT /api/company/{companyId}/rules
 * Hook: usePutCompanyCompanyIdRules
 */
// @preserve-start
export const usePutCompanyCompanyIdRules = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdRulesApiForm) =>
      putCompanyCompanyIdRulesApi(data),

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
