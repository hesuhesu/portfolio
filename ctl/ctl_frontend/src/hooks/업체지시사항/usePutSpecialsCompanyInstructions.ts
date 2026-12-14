import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutSpecialsCompanyInstructionsApiForm } from '../../interfaces/업체지시사항';
import { putSpecialsCompanyInstructionsApi } from '../../apis/업체지시사항';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 업체 지시사항 수정
 * PUT /api/specials/company-instructions
 * Hook: usePutSpecialsCompanyInstructions
 */
export const usePutSpecialsCompanyInstructions = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutSpecialsCompanyInstructionsApiForm) =>
      putSpecialsCompanyInstructionsApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
