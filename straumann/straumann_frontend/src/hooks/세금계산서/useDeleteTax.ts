import { useMutation } from '@tanstack/react-query';
import { DeleteTaxApiForm } from '../../interfaces/세금계산서';
import { deleteTaxApi } from '../../apis/세금계산서';

/** id 단건 삭제 API — 배치는 호출부에서 mutateAsync로 순차 호출 */
export const useDeleteTax = () => {
  return useMutation({
    mutationFn: (data: DeleteTaxApiForm) => deleteTaxApi(data),
  });
};
