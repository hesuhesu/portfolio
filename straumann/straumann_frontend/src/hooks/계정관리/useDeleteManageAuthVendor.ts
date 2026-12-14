import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteManageAuthVendorApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { DeleteManageAuthVendorApiForm } from '../../interfaces/계정관리';

export const useDeleteManageAuthVendor = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: DeleteManageAuthVendorApiForm) =>
      deleteManageAuthVendorApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['GetManageAuthVendor'] });
        handleModal({
          isOpen: true,
          contents: '선택한 고객 계정이 삭제되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '선택한 고객 계정 삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '선택한 고객 계정 삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
