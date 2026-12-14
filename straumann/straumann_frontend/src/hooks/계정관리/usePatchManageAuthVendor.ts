import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchManageAuthVendorApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { PatchManageAuthVendorApiForm } from '../../interfaces/계정관리';

export const usePatchManageAuthVendor = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchManageAuthVendorApiForm) =>
      patchManageAuthVendorApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['GetManageAuthVendor'] });
        handleModal({
          isOpen: true,
          contents: '고객 계정 정보가 수정되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '고객 계정 정보 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '고객 계정 정보 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
