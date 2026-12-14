import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteMedicineApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteMedicine = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (medicineOid: number[]) => deleteMedicineApi(medicineOid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMedicine'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '등록된 의약품 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '등록된 의약품 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
