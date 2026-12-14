import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMedicineStockApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';
import { PostMedicineStockApiForm } from '../../interface/medicine';

export const usePostMedicineStock = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostMedicineStockApiForm) => postMedicineStockApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMedicineStockCorrectionList'] });
        qc.invalidateQueries({ queryKey: ['getMedicineStock'] });
        // handleModal({
        //   isOpen: true,
        //   contents: '의약품 구매이 완료되었습니다.',
        //   type: 'alert',
        //   depth: depth,
        // });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '의약품 구매/재고보정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '의약품 구매/재고보정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
