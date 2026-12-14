import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsNotifySelfApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsNotifySelfApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * SSE 자기 자신 알림 전송
 * POST /api/progress/rule-tools/notify-self
 * Hook: usePostProgressRuleToolsNotifySelf
 */
export const usePostProgressRuleToolsNotifySelf = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsNotifySelfApiForm) =>
      postProgressRuleToolsNotifySelfApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
