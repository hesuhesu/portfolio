import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putOwnerCommunityNoticeOidApi } from '../../api/owner-community';
import { useModal } from '../../common/hooks/useModal';
import { PutOwnerCommunityNoticeOidApiForm } from '../../interface/owner-community';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePutOwnerCommunityNoticeOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PutOwnerCommunityNoticeOidApiForm) =>
      putOwnerCommunityNoticeOidApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '공지사항이 수정되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            goToNavigation(`community/tab-1/detail/${variables.oid}`, {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '공지사항 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '공지사항 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
