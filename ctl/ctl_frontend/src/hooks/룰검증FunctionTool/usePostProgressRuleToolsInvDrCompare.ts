import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsInvDrCompareApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsInvDrCompareApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * INV와 DR 숫자 비교
 * POST /api/progress/rule-tools/inv-dr-compare
 * Hook: usePostProgressRuleToolsInvDrCompare
 */
export const usePostProgressRuleToolsInvDrCompare = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsInvDrCompareApiForm) =>
      postProgressRuleToolsInvDrCompareApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
