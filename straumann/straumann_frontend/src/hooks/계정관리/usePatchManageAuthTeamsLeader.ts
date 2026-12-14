import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchManageAuthTeamsLeaderApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { PatchManageAuthTeamsLeaderApiForm } from '../../interfaces/계정관리';

export const usePatchManageAuthTeamsLeader = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      teamCode,
      data,
    }: {
      teamCode: string;
      data: PatchManageAuthTeamsLeaderApiForm;
    }) => patchManageAuthTeamsLeaderApi(teamCode, data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthTeams'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthTeamsTeamCode'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthSales'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthSalesCe'] });
        handleModal({
          isOpen: true,
          contents: '영업팀장이 지정되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '영업팀장 지정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '영업팀장 지정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
