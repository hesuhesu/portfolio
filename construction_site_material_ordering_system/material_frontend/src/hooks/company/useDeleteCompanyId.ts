import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCompanyIdApi } from '../../api/company';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteCompanyId = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      deleteCompanyIdApi({ id: id, status: status }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getCompany'],
        });
        handleModal({
          isOpen: true,
          contents: '삭제가 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
