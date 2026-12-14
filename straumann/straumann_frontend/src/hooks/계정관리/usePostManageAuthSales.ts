import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postManageAuthSalesApi } from '../../apis/계정관리';
import { useModal } from '../../common/hooks/useModal';
import { PostManageAuthSalesApiForm } from '../../interfaces/계정관리';

export const usePostManageAuthSales = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostManageAuthSalesApiForm) =>
      postManageAuthSalesApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getManageAuthSales'] });
        handleModal({
          isOpen: true,
          contents: '직원 정보가 등록되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '영업 정보 등록에 실패하였습니다.',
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
