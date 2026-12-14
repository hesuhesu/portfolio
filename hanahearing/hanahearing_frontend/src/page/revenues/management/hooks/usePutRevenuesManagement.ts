import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putRevenuesManagementApi } from '../../../../api/revenues/management';
import { useModal } from '../../../../common/hooks/useModal';
import { RevenuesManagementDetailType } from '../../interface/management';

export const usePutRevenuesManagement = (
  closeCallback?: (purchaseType: number) => any,
) => {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: RevenuesManagementDetailType) =>
      putRevenuesManagementApi(data),
    onSuccess: (r, v) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '수정되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({
              queryKey: ['getRevenuesManagementDetail', res.result],
            });
            closeCallback && closeCallback(Number(v.purchaseType));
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
