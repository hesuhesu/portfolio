import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostProgressRuleToolsBlPlPiecesCompareApiForm } from '../../interfaces/룰검증FunctionTool';
import { postProgressRuleToolsBlPlPiecesCompareApi } from '../../apis/룰검증FunctionTool';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * BL/PL pieces 비교
 * POST /api/progress/rule-tools/bl-pl-pieces-compare
 * Hook: usePostProgressRuleToolsBlPlPiecesCompare
 */
export const usePostProgressRuleToolsBlPlPiecesCompare = (
  depth: number = 8,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostProgressRuleToolsBlPlPiecesCompareApiForm) =>
      postProgressRuleToolsBlPlPiecesCompareApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
