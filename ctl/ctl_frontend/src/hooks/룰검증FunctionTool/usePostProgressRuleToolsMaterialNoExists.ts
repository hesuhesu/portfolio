import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsMaterialNoExistsApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsMaterialNoExistsApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 시리즈 파트 체크
 * POST /api/progress/rule-tools/material-no-exists
 * Hook: usePostProgressRuleToolsMaterialNoExists
 */
export const usePostProgressRuleToolsMaterialNoExists = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsMaterialNoExistsApiForm) =>
      postProgressRuleToolsMaterialNoExistsApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
