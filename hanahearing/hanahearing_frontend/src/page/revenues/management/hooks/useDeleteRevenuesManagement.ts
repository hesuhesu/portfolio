import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteRevenuesManagementApi } from '../../../../api/revenues/management';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteRevenuesManagement = (closeCallback?: () => any) => {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: number) => deleteRevenuesManagementApi(data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '삭제되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({
              queryKey: ['getRevenuesManagementListFiltered'],
            });
            closeCallback && closeCallback();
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
