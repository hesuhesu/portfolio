import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyCompanyIdTemplatesOcrColumnsApiForm } from '../../interfaces/템플릿관리';
import { putCompanyCompanyIdTemplatesOcrColumnsApi } from '../../apis/템플릿관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * OCR 컬럼 단일 수정
 * PUT /api/company/{companyId}/templates/ocr-columns
 * Hook: usePutCompanyCompanyIdTemplatesOcrColumns
 */
// @preserve-start
export const usePutCompanyCompanyIdTemplatesOcrColumns = (
  depth: number = 8,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdTemplatesOcrColumnsApiForm) =>
      putCompanyCompanyIdTemplatesOcrColumnsApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      // alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
// @preserve-end;
