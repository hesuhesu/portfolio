import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyCompanyIdTemplatesApiForm } from '../../interfaces/템플릿관리';
import { putCompanyCompanyIdTemplatesApi } from '../../apis/템플릿관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 템플릿 기본정보 수정
 * PUT /api/company/{companyId}/templates
 * Hook: usePutCompanyCompanyIdTemplates
 */
export const usePutCompanyCompanyIdTemplates = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdTemplatesApiForm) =>
      putCompanyCompanyIdTemplatesApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
