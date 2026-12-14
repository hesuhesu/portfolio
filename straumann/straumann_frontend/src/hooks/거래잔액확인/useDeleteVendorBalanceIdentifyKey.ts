import { useMutation } from '@tanstack/react-query';
import { deleteVendorBalanceIdentifyKeyApi } from '../../apis/거래잔액확인';
import { DeleteVendorBalanceIdentifyKeyApiForm } from '../../interfaces/거래잔액확인';

/** identifyKey 기준 업로드 배치 삭제 */
export const useDeleteVendorBalanceIdentifyKey = () => {
  return useMutation({
    mutationFn: (data: DeleteVendorBalanceIdentifyKeyApiForm) =>
      deleteVendorBalanceIdentifyKeyApi(data),
  });
};
