import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteManageAuthSalesApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { DeleteManageAuthSalesApiForm } from '../../interfaces/계정관리';

export const useDeleteManageAuthSales = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: DeleteManageAuthSalesApiForm) =>
      deleteManageAuthSalesApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['GetManageAuthSales'] });
        handleModal({
          isOpen: true,
          contents: '선택한 직원 계정이 삭제되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          '선택한 직원 계정 삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '선택한 직원 계정 삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
