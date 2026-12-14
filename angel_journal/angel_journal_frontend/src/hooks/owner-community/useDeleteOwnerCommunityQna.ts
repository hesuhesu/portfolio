import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  deleteOwnerCommunityNoticeApi,
  deleteOwnerCommunityQnaApi,
} from '../../api/owner-community';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteOwnerCommunityQna = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (oids: number[]) => deleteOwnerCommunityQnaApi(oids),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getStudent'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? 'QnA 다중 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: 'QnA 다중 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
