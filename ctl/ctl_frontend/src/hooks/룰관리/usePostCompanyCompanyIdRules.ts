import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyCompanyIdRulesApiForm } from '../../interfaces/룰관리';
import { postCompanyCompanyIdRulesApi } from '../../apis/룰관리';
import { useModal } from '../../common/hooks/useModal';

/**
 * 룰 단일 등록
 * POST /api/company/{companyId}/rules
 * Hook: usePostCompanyCompanyIdRules
 */
// @preserve-start
export const usePostCompanyCompanyIdRules = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdRulesApiForm) =>
      postCompanyCompanyIdRulesApi(data),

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
