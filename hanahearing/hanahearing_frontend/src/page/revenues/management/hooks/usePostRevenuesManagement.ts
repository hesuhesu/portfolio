import { useMutation } from '@tanstack/react-query';
import { postRevenuesManagementApi } from '../../../../api/revenues/management';
import { useModal } from '../../../../common/hooks/useModal';
import { RevenuesManagementDetailType } from '../../interface/management';

export const usePostRevenuesManagement = (
  closeCallback?: (id: number, purchaseType: number) => any,
) => {
  const { handleModal } = useModal();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: RevenuesManagementDetailType) =>
      postRevenuesManagementApi(data),
    onSuccess: (r, v) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '등록되었습니다.',
          closeAction: () => {
            closeCallback && closeCallback(res.result, Number(v.purchaseType));
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.message,
        });
      }
    },
    onError: (error) => {
      console.error('Error:', error);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: (error as any).data.message,
      });
    },
  });

  return { mutate, mutateAsync };
};
