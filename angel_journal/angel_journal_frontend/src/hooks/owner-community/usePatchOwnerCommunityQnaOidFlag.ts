import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchOwnerCommunityQnaOidFlagApi } from '../../api/owner-community';
import { useModal } from '../../common/hooks/useModal';

export const usePatchOwnerCommunityQnaOidFlag = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({ oid, flag }: { oid: number; flag: number }) =>
      patchOwnerCommunityQnaOidFlagApi({ oid: oid, flag: flag }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getCommunityQnaList'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? 'QnA 공개/비공개 상태 변경에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: 'QnA 공개/비공개 상태 변경에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
