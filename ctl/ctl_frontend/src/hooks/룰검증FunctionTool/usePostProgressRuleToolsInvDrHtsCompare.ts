import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsInvDrHtsCompareApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsInvDrHtsCompareApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * INV/DR Line별 HTS 앞자리 비교
 * POST /api/progress/rule-tools/inv-dr-hts-compare
 * Hook: usePostProgressRuleToolsInvDrHtsCompare
 */
export const usePostProgressRuleToolsInvDrHtsCompare = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsInvDrHtsCompareApiForm) =>
      postProgressRuleToolsInvDrHtsCompareApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
