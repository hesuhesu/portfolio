import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postManageAuthVendorApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { PostManageAuthVendorApiForm } from '../../interfaces/계정관리';

export const usePostManageAuthVendor = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostManageAuthVendorApiForm) =>
      postManageAuthVendorApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['GetManageAuthVendor'] });
        handleModal({
          isOpen: true,
          contents: '고객 정보가 등록되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '고객 정보 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '고객 정보 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
