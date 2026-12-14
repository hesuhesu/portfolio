import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMemberApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';
import { PostMemberApiForm } from '../../interface/member';

export const usePostMember = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostMemberApiForm) => postMemberApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getMember'],
        });
        handleModal({
          isOpen: true,
          contents: '등록 신청이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '등록 신청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '등록 신청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
