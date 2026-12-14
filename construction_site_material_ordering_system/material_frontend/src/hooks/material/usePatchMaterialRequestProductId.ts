import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMaterialRequestProductIdApi } from '../../api/material';
import { useModal } from '../../common/hooks/useModal';

export const usePatchMaterialRequestProductId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({
      id,
      materialId,
    }: {
      id: number | null;
      materialId: number | null;
    }) => patchMaterialRequestProductIdApi({ id: id, materialId: materialId }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMaterialRequestDetailId'] });
        qc.invalidateQueries({
          queryKey: ['getMaterialRequestTotal'],
        });
        qc.invalidateQueries({
          queryKey: ['getMaterialRequest'],
        });
        handleModal({
          isOpen: true,
          contents: '품목 변경을 완료했습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '품목 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '품목 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
