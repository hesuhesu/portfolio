import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchOwnerMedicineRequestOidApi } from '../../api/owner-medicine';
import { useModal } from '../../common/hooks/useModal';
import { PatchOwnerMedicineRequestOidApiForm } from '../../interface/owner-medicine';

export const usePatchOwnerMedicineRequestOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchOwnerMedicineRequestOidApiForm) =>
      patchOwnerMedicineRequestOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getOwnerMedicineRequest'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message,
        type: 'alert',
        depth: depth,
      });
    },
    onError: (error: any) => {
      handleModal({
        isOpen: true,
        contents:
          error?.response?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
