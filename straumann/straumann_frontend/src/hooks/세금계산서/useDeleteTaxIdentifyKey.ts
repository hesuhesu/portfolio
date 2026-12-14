import { useMutation } from '@tanstack/react-query';
import { deleteTaxIdentifyKeyApi } from '../../apis/세금계산서';
import { DeleteTaxIdentifyKeyApiForm } from '../../interfaces/세금계산서';

/** identifyKey 기준 업로드 배치 삭제 */
export const useDeleteTaxIdentifyKey = () => {
  return useMutation({
    mutationFn: (data: DeleteTaxIdentifyKeyApiForm) =>
      deleteTaxIdentifyKeyApi(data),
  });
};
