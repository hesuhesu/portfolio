import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchManageAuthSalesCeApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';

export const usePatchManageAuthSalesCe = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (sgrp: string) => patchManageAuthSalesCeApi(sgrp),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthSalesCe'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthTeams'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthSales'] });
        handleModal({
          isOpen: true,
          contents: '영업관리로 지정되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '영업관리 지정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '영업관리 지정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
