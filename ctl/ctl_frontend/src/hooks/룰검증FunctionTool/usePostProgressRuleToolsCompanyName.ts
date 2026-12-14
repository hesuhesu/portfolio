import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsCompanyNameApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsCompanyNameApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 회사명 조회
 * POST /api/progress/rule-tools/company-name
 * Hook: usePostProgressRuleToolsCompanyName
 */
export const usePostProgressRuleToolsCompanyName = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsCompanyNameApiForm) =>
      postProgressRuleToolsCompanyNameApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
