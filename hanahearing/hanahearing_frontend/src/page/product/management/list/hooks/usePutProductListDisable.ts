import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putProductListDisable } from '../../../../../api/product/management';
import { useModal } from '../../../../../common/hooks/useModal';

export const usePutProductListDisable = (closeCallback?: () => any) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: number[]) => putProductListDisable(data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '삭제되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({
              queryKey: ['getProductList'],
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
