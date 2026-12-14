import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMedicineOidApi } from '../../api/medicine';
import { useModal } from '../../common/hooks/useModal';
import { PatchMedicineOidApiForm } from '../../interface/medicine';

export const usePatchMedicineOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchMedicineOidApiForm) => patchMedicineOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMedicine'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '의약품 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '의약품 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
