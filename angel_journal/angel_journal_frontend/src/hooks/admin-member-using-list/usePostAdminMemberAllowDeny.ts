import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAdminMemberAllowDenyApi } from '../../api/admin-member-using-list';
import { useModal } from '../../common/hooks/useModal';
import { PostAdminMemberAllowDenyApiForm } from '../../interface/admin-member-using-list';

export const usePostAdminMemberAllowDeny = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAdminMemberAllowDenyApiForm) =>
      postAdminMemberAllowDenyApi(data),
    onSuccess: (res, variable) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getAdminMemberUsingList'] });
        handleModal({
          isOpen: true,
          contents: `사용자 ${variable.type === 'Y' ? '승인' : '반려'} 성공했습니다.`,
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '사용자 승인/반려 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '사용자 승인/반려 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
