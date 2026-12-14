import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyCompanyIdPartMastersApiForm } from '../../interfaces/파트마스터관리';
import { putCompanyCompanyIdPartMastersApi } from '../../apis/파트마스터관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 파트마스터 수정
 * PUT /api/company/{companyId}/part-masters
 * Hook: usePutCompanyCompanyIdPartMasters
 */
export const usePutCompanyCompanyIdPartMasters = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdPartMastersApiForm) =>
      putCompanyCompanyIdPartMastersApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
