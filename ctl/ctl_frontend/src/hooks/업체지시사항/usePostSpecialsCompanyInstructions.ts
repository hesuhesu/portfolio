import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostSpecialsCompanyInstructionsApiForm } from '../../interfaces/업체지시사항';
import { postSpecialsCompanyInstructionsApi } from '../../apis/업체지시사항';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 업체 지시사항 등록
 * POST /api/specials/company-instructions
 * Hook: usePostSpecialsCompanyInstructions
 */
export const usePostSpecialsCompanyInstructions = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostSpecialsCompanyInstructionsApiForm) =>
      postSpecialsCompanyInstructionsApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
