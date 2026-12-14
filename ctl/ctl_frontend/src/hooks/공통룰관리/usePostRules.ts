import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostRulesApiForm } from '../../interfaces/공통룰관리';
import { postRulesApi } from '../../apis/공통룰관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 공통룰 단일 등록
 * POST /api/rules
 * Hook: usePostRules
 */
// @preserve-start
export const usePostRules = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostRulesApiForm) => postRulesApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getRules'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
