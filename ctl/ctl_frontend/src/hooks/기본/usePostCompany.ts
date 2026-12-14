import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyApiForm } from '../../interfaces/기본';
import { postCompanyApi } from '../../apis/기본';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 업체 등록
 * POST /api/company
 * Hook: usePostCompany
 */
export const usePostCompany = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostCompanyApiForm) => postCompanyApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
