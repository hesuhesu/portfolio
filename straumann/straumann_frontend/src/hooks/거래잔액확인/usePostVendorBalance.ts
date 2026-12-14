import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postVendorBalanceApi } from '../../apis/거래잔액확인';
import { useModal } from '../../common/hooks/useModal';
import { PostVendorBalanceApiForm } from '../../interfaces/거래잔액확인';

export const usePostVendorBalance = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostVendorBalanceApiForm) => postVendorBalanceApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getVendorBalance'] });
        handleModal({
          isOpen: true,
          contents: '거래 잔액 파일 업로드가 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '거래 잔액 파일 업로드에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '거래 잔액 파일 업로드에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
