import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMedicineRequestApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';
import { PatchMedicineRequestApiForm } from '../../interface/medicine';

export const usePatchMedicineRequest = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchMedicineRequestApiForm) =>
      patchMedicineRequestApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMedicineRequest'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          '의약품 등록 요청 정보 업데이트에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '의약품 등록 요청 정보 업데이트에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
