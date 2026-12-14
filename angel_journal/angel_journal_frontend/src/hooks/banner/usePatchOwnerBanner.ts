import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchOwnerBannerApi } from '../../api/banner';
import { useModal } from '../../common/hooks/useModal';
import { PatchOwnerBannerApiForm } from '../../interface/banner';

export const usePatchOwnerBanner = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchOwnerBannerApiForm) =>
      patchOwnerBannerApi({ data }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getBanner'] });
        handleModal({
          isOpen: true,
          title: '확인',
          contents: '저장 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '배너 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '배너 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
