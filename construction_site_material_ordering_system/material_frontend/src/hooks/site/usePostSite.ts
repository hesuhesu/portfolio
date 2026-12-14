import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSiteApi } from '../../api/site';
import { useModal } from '../../common/hooks/useModal';
import { PostSiteApiForm } from '../../interface/site';

export const usePostSite = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSiteApiForm) => postSiteApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getSiteV2'],
        });
        handleModal({
          isOpen: true,
          contents: '현장 등록이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '현장 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '현장 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
