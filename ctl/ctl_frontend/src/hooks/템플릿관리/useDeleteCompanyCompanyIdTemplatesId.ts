import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdTemplatesIdApiForm } from '../../interfaces/템플릿관리';
import { deleteCompanyCompanyIdTemplatesIdApi } from '../../apis/템플릿관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 템플릿 삭제
 * DELETE /api/company/{companyId}/templates/{id}
 * Hook: useDeleteCompanyCompanyIdTemplatesId
 */
export const useDeleteCompanyCompanyIdTemplatesId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: DeleteCompanyCompanyIdTemplatesIdApiForm) =>
      deleteCompanyCompanyIdTemplatesIdApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
