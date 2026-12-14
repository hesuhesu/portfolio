import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteManageAuthTeamsMemberApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteManageAuthTeamsMember = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      teamCode,
      memberSgrp,
    }: {
      teamCode: string;
      memberSgrp: string;
    }) => deleteManageAuthTeamsMemberApi(teamCode, memberSgrp),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthTeams'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthTeamsTeamCode'] });
        handleModal({
          isOpen: true,
          contents: '영업팀원이 제거되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '영업팀원 제거에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '영업팀원 제거에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
