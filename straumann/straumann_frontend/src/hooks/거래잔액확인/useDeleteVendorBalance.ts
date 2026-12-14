import { useMutation } from '@tanstack/react-query';
import { DeleteVendorBalanceApiForm } from '../../interfaces/거래잔액확인';
import { deleteVendorBalanceApi } from '../../apis/거래잔액확인';

/** id 단건 삭제 API — 배치는 호출부에서 mutateAsync로 순차 호출 */
export const useDeleteVendorBalance = () => {
  return useMutation({
    mutationFn: (data: DeleteVendorBalanceApiForm) =>
      deleteVendorBalanceApi(data),
  });
};
