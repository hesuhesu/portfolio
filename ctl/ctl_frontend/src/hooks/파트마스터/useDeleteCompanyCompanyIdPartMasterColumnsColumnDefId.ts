import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm } from '../../interfaces/파트마스터';
import { deleteCompanyCompanyIdPartMasterColumnsColumnDefIdApi } from '../../apis/파트마스터';
import { useModal } from '../../common/hooks/useModal';

type PartMasterColumnMutationOptions = {
  silentSuccess?: boolean;
};

/**
 * 파트마스터 컬럼 정의 삭제
 * DELETE /api/company/{companyId}/part-master/columns/{columnDefId}
 * Hook: useDeleteCompanyCompanyIdPartMasterColumnsColumnDefId
 */
// @preserve-start
export const useDeleteCompanyCompanyIdPartMasterColumnsColumnDefId = (
  depth: number = 8,
  options?: PartMasterColumnMutationOptions,
) => {
  const qc = useQueryClient();
  const { alertModal, errorModal } = useModal();

  return useMutation({
    mutationFn: (
      data?: DeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm,
    ) => deleteCompanyCompanyIdPartMasterColumnsColumnDefIdApi(data),

    onSuccess: (res) => {
      qc.invalidateQueries({
        queryKey: ['getCompanyCompanyIdPartMasterColumns'],
      });
      qc.invalidateQueries({
        queryKey: ['getCompanyCompanyIdPartMasterRows'],
      });
      if (!options?.silentSuccess) {
        alertModal(res?.data?.message ?? '', depth);
      }
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end
