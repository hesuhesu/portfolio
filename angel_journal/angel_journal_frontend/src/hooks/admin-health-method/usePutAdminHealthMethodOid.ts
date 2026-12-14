import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putAdminHealthMethodOidApi } from '../../api/admin-health-method';
import { useModal } from '../../common/hooks/useModal';
import { PutAdminHealthMethodOidApiForm } from '../../interface/admin-health-method';

export const usePutAdminHealthMethodOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PutAdminHealthMethodOidApiForm) =>
      putAdminHealthMethodOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getAdminHealthMethod'],
        });
        handleModal({
          isOpen: true,
          contents: '건강관리 쪽지가 수정되었습니다.',
          type: 'alert',
          depth: depth,
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '건강관리 쪽지 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '건강관리 쪽지 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
