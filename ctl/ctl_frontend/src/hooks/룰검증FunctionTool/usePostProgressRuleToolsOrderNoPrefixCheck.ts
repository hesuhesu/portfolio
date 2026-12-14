import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsOrderNoPrefixCheckApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsOrderNoPrefixCheckApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * DR Order No prefix 시작/끝 검사
 * POST /api/progress/rule-tools/order-no-prefix-check
 * Hook: usePostProgressRuleToolsOrderNoPrefixCheck
 */
export const usePostProgressRuleToolsOrderNoPrefixCheck = (
  depth: number = 8,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsOrderNoPrefixCheckApiForm) =>
      postProgressRuleToolsOrderNoPrefixCheckApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
