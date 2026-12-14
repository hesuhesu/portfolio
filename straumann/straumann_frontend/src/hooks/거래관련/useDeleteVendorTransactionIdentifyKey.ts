import { useMutation } from '@tanstack/react-query';
import { deleteVendorTransactionIdentifyKeyApi } from '../../apis/거래관련';
import { DeleteVendorTransactionIdentifyKeyApiForm } from '../../interfaces/거래관련';

/** identifyKey 기준 업로드 배치 삭제 */
export const useDeleteVendorTransactionIdentifyKey = () => {
  return useMutation({
    mutationFn: (data: DeleteVendorTransactionIdentifyKeyApiForm) =>
      deleteVendorTransactionIdentifyKeyApi(data),
  });
};
