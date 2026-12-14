import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postTaxApi } from '../../apis/세금계산서';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostTaxApiForm } from '../../interfaces/세금계산서';

export const usePostTax = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostTaxApiForm) => postTaxApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getTax'] });
        handleModal({
          isOpen: true,
          contents: '엑셀 파일이 성공적으로 업로드 되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '엑셀 파일 업로드에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '엑셀 파일 업로드에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
