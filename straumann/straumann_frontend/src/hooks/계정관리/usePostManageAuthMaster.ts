import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postManageAuthMasterApi } from '../../apis/계정관리';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostManageAuthMasterApiForm } from '../../interfaces/계정관리';

export const usePostManageAuthMaster = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PostManageAuthMasterApiForm) =>
      postManageAuthMasterApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthVendor'] });
        qc.invalidateQueries({ queryKey: ['getManageAuthSales'] });
        handleModal({
          isOpen: true,
          contents: '마스터 파일 업로드가 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '마스터 파일 업로드에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '마스터 파일 업로드 중 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
