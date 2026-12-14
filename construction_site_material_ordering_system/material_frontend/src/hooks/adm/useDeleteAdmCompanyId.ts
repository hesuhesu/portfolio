import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteAdmCompanyIdApi } from '../../api/adm';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteAdmCompanyId = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      deleteAdmCompanyIdApi({ id: id, status: status }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getAdmCompanyId'],
        });
        handleModal({
          isOpen: true,
          contents: '상태 변경이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
