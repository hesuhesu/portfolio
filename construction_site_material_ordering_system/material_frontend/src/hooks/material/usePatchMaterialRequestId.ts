import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMaterialRequestIdApi } from '../../api/material';
import { useModal } from '../../common/hooks/useModal';
import { PatchMaterialRequestIdApiForm } from '../../interface/material';

export const usePatchMaterialRequestId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchMaterialRequestIdApiForm) =>
      patchMaterialRequestIdApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '자재 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '자재 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
