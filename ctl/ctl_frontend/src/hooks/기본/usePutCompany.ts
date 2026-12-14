import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyApiForm } from '../../interfaces/기본';
import { putCompanyApi } from '../../apis/기본';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 업체 수정
 * PUT /api/company
 * Hook: usePutCompany
 */
export const usePutCompany = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutCompanyApiForm) => putCompanyApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
