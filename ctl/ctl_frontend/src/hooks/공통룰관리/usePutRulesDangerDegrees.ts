import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutRulesDangerDegreesApiForm } from '../../interfaces/공통룰관리';
import { putRulesDangerDegreesApi } from '../../apis/공통룰관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 공통 위험도 등급 저장
 * PUT /api/rules/danger-degrees
 * Hook: usePutRulesDangerDegrees
 */
// @preserve-start
export const usePutRulesDangerDegrees = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutRulesDangerDegreesApiForm) =>
      putRulesDangerDegreesApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['getRulesDangerDegrees'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
