import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm } from '../../interfaces/템플릿관리';
import { putCompanyCompanyIdTemplatesOcrColumnsReorderApi } from '../../apis/템플릿관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 * OCR 컬럼 순서 변경
 * PUT /api/company/{companyId}/templates/ocr-columns/reorder
 * Hook: usePutCompanyCompanyIdTemplatesOcrColumnsReorder
 */
// @preserve-start
export const usePutCompanyCompanyIdTemplatesOcrColumnsReorder = (
  depth: number = 8,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm) =>
      putCompanyCompanyIdTemplatesOcrColumnsReorderApi(data),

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
