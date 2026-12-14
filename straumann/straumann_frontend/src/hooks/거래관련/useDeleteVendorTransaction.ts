import { useMutation } from '@tanstack/react-query';
import { DeleteVendorTransactionApiForm } from '../../interfaces/거래관련';
import { deleteVendorTransactionApi } from '../../apis/거래관련';

/** transactionType + id 단건 삭제 — 배치는 호출부에서 mutateAsync로 순차 호출 */
export const useDeleteVendorTransaction = () => {
  return useMutation({
    mutationFn: (data: DeleteVendorTransactionApiForm) =>
      deleteVendorTransactionApi(data),
  });
};
