import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyCompanyIdPartMastersApiForm } from '../../interfaces/파트마스터관리';
import { postCompanyCompanyIdPartMastersApi } from '../../apis/파트마스터관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 파트마스터 등록
 * POST /api/company/{companyId}/part-masters
 * Hook: usePostCompanyCompanyIdPartMasters
 */
export const usePostCompanyCompanyIdPartMasters = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdPartMastersApiForm) =>
      postCompanyCompanyIdPartMastersApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
