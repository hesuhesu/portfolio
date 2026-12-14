import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postVendorApi } from '../../api/vendor';
import { useModal } from '../../common/hooks/useModal';
import { PostVendorApiForm } from '../../interface/vendor';

export const usePostVendor = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostVendorApiForm) => postVendorApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getVendor'],
        });
        handleModal({
          isOpen: true,
          contents: '신규 거래처가 등록되었습니다.',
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
