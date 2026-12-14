import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteMemberIdApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteMemberId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: ({
      id,
      siteId,
      teamId,
      status,
    }: {
      id: number;
      siteId: number;
      teamId: number | null;
      status: string;
    }) =>
      deleteMemberIdApi({
        id: id,
        siteId: siteId,
        teamId: teamId,
        status: status,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getMember'],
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
