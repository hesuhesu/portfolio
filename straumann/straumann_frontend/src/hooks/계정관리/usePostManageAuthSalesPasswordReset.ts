import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postManageAuthSalesPasswordResetApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { PostManageAuthSalesPasswordResetApiForm } from '../../interfaces/계정관리';

export const usePostManageAuthSalesPasswordReset = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostManageAuthSalesPasswordResetApiForm) =>
      postManageAuthSalesPasswordResetApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '직원 비밀번호가 초기화되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '직원 비밀번호 초기화에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '직원 비밀번호 초기화에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
