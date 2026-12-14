import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyCompanyIdPartMasterUploadApiForm } from '../../interfaces/파트마스터';
import { postCompanyCompanyIdPartMasterUploadApi } from '../../apis/파트마스터';
import { useModal } from '../../common/hooks/useModal';

/**
 * 파트마스터 엑셀 업로드
 * POST /api/company/{companyId}/part-master/upload
 * Hook: usePostCompanyCompanyIdPartMasterUpload
 */
// @preserve-start
export const usePostCompanyCompanyIdPartMasterUpload = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdPartMasterUploadApiForm) =>
      postCompanyCompanyIdPartMasterUploadApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['getCompanyCompanyIdPartMasterRows'],
      });
      qc.invalidateQueries({
        queryKey: ['getCompanyCompanyIdPartMasterRowsAll'],
      });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
