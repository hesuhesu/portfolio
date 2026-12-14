import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteMedicineStockApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteMedicineStock = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (oid: number[]) => deleteMedicineStockApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMedicineStockCorrectionList'] });
        qc.invalidateQueries({ queryKey: ['getMedicineStock'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '구매/재고 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '구매/재고 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
