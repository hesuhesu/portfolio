import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchManageAuthSalesApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { PatchManageAuthSalesApiForm } from '../../interfaces/계정관리';

export const usePatchManageAuthSales = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchManageAuthSalesApiForm) =>
      patchManageAuthSalesApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthSales'] });
        handleModal({
          isOpen: true,
          contents: '직원 계정 정보가 수정되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '직원 정보 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '직원 정보 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
