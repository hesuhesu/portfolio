import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postVendorTransactionApi } from '../../apis/거래관련';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostVendorTransactionApiForm } from '../../interfaces/거래관련';

export const usePostVendorTransaction = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PostVendorTransactionApiForm) =>
      postVendorTransactionApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getVendorTransaction'] });
        handleModal({
          isOpen: true,
          contents: '엑셀파일 업로드가 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '엑셀파일 업로드에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '엑셀파일 업로드 중 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
