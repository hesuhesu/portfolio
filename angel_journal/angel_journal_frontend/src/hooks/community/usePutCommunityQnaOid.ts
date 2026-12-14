import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putCommunityQnaOidApi } from '../../api/community';
import { useModal } from '../../common/hooks/useModal';
import { PutCommunityQnaOidApiForm } from '../../interface/community';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePutCommunityQnaOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PutCommunityQnaOidApiForm) =>
      putCommunityQnaOidApi(data),
    onSuccess: (res, variables) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: 'Q&A가 성공적으로 수정되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () =>
            goToNavigation(`community/tab-2/detail/${variables.oid}`, {}, true),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? 'Q&A 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: 'Q&A 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
