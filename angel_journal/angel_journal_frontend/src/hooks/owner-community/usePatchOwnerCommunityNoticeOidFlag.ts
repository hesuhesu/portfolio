import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchOwnerCommunityNoticeOidFlagApi } from '../../api/owner-community';
import { useModal } from '../../common/hooks/useModal';

export const usePatchOwnerCommunityNoticeOidFlag = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({ oid, flag }: { oid: number; flag: number }) =>
      patchOwnerCommunityNoticeOidFlagApi({ oid: oid, flag: flag }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getCommunityNoticeList'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          '공지사항 공개/비공개 상태 변경에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '공지사항 공개/비공개 상태 변경에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
