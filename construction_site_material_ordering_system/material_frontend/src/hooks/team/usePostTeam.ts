import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postTeamApi } from '../../api/team';
import { useModal } from '../../common/hooks/useModal';
import { PostTeamApiForm } from '../../interface/team';

export const usePostTeam = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostTeamApiForm) => postTeamApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getTeam'],
        });
        handleModal({
          isOpen: true,
          contents: '팀 등록이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '팀 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '팀 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
