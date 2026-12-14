import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchPurchaseIdApi } from '../../api/purchase';
import { useModal } from '../../common/hooks/useModal';
import { PatchPurchaseIdApiForm } from '../../interface/purchase';

export const usePatchPurchaseId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchPurchaseIdApiForm) => patchPurchaseIdApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '구매 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '구매 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
