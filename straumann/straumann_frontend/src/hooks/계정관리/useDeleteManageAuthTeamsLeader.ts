import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteManageAuthTeamsLeaderApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteManageAuthTeamsLeader = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (teamCode: string) => deleteManageAuthTeamsLeaderApi(teamCode),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthTeams'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthTeamsTeamCode'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthSales'] });
        handleModal({
          isOpen: true,
          contents: '영업팀장 지정이 해제되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '영업팀장 해제에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '영업팀장 해제에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
