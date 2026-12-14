import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteCompanyCompanyIdInstructionsIdApiForm } from '../../interfaces/요청사항(지시사항)관리';
import { deleteCompanyCompanyIdInstructionsIdApi } from '../../apis/요청사항(지시사항)관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 지시사항 삭제
 * DELETE /api/company/{companyId}/instructions/{id}
 * Hook: useDeleteCompanyCompanyIdInstructionsId
 */
export const useDeleteCompanyCompanyIdInstructionsId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: DeleteCompanyCompanyIdInstructionsIdApiForm) =>
      deleteCompanyCompanyIdInstructionsIdApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
