import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutRulesRiskWeightsApiForm } from '../../interfaces/공통룰관리';
import { putRulesRiskWeightsApi } from '../../apis/공통룰관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 공통룰 Risk Score·가중치 일괄 수정
 * PUT /api/rules/risk-weights
 * Hook: usePutRulesRiskWeights
 */
// @preserve-start
export const usePutRulesRiskWeights = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutRulesRiskWeightsApiForm) =>
      putRulesRiskWeightsApi(data),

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
