import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostCompanyCompanyIdTemplatesApiForm } from '../../interfaces/템플릿관리';
import { postCompanyCompanyIdTemplatesApi } from '../../apis/템플릿관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * 템플릿 기본정보 등록
 * POST /api/company/{companyId}/templates
 * Hook: usePostCompanyCompanyIdTemplates
 */
export const usePostCompanyCompanyIdTemplates = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostCompanyCompanyIdTemplatesApiForm) =>
      postCompanyCompanyIdTemplatesApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
