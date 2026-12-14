import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyCompanyIdPartMasterRowsApiForm } from '../../interfaces/파트마스터';
import { postCompanyCompanyIdPartMasterRowsApi } from '../../apis/파트마스터';
import { useModal } from '../../common/hooks/useModal';

/**
 * 파트마스터 단일 행 등록
 * POST /api/company/{companyId}/part-master/rows
 * Hook: usePostCompanyCompanyIdPartMasterRows
 */
// @preserve-start
export const usePostCompanyCompanyIdPartMasterRows = (depth: number = 8) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdPartMasterRowsApiForm) =>
      postCompanyCompanyIdPartMasterRowsApi(data),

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
