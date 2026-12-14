import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAdminMemberSendOutApi } from '../../api/admin-member-using-list';
import { useModal } from '../../common/hooks/useModal';
import { PostAdminMemberSendOutApiForm } from '../../interface/admin-member-using-list';

export const usePostAdminMemberSendOut = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAdminMemberSendOutApiForm) =>
      postAdminMemberSendOutApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getAdminMemberUsingList'] });
        handleModal({
          isOpen: true,
          contents: `사용자 내보내기 성공했습니다.`,
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '사용자 내보내기 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '사용자 내보내기 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
