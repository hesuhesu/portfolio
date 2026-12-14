import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAdminHealthMethodOidApi } from '../../api/admin-health-method';
import { useModal } from '../../common/hooks/useModal';
import { DeleteAdminHealthMethodOidApiForm } from '../../interface/admin-health-method';

export const useDeleteAdminHealthMethodOid = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: DeleteAdminHealthMethodOidApiForm) =>
      deleteAdminHealthMethodOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getAdminHealthMethod'],
        });
        handleModal({
          isOpen: true,
          contents: '건강관리 쪽지가 삭제되었습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '건강관리 쪽지 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '건강관리 쪽지 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
