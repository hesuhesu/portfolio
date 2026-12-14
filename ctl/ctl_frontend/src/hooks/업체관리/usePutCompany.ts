import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyApiForm } from '../../interfaces/업체관리';
import { putCompanyApi } from '../../apis/업체관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 업체 수정
 * PUT /api/company
 * Hook: usePutCompany
 */
// @preserve-start
export const usePutCompany = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutCompanyApiForm) => putCompanyApi(data),

    onSuccess: (res) => {
      // 상세·목록 모두 갱신 — 수정 직후 사이드 업체 목록에 반영
      qc.invalidateQueries({ queryKey: ['getCompanyId'] });
      qc.invalidateQueries({ queryKey: ['getCompany'] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
