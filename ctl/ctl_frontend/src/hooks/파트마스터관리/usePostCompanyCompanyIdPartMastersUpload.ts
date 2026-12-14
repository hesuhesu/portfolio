import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyCompanyIdPartMastersUploadApiForm } from '../../interfaces/파트마스터관리';
import { postCompanyCompanyIdPartMastersUploadApi } from '../../apis/파트마스터관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 파트마스터 엑셀 일괄 업로드
 * POST /api/company/{companyId}/part-masters/upload
 * Hook: usePostCompanyCompanyIdPartMastersUpload
 */
export const usePostCompanyCompanyIdPartMastersUpload = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdPartMastersUploadApiForm) =>
      postCompanyCompanyIdPartMastersUploadApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
