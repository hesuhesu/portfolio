import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putProductDetailApi } from '../../../../../api/product/management';
import { useModal } from '../../../../../common/hooks/useModal';

export const usePutProductDetail = (closeCallback?: () => any) => {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: { data: FormData; productId: number }) =>
      putProductDetailApi(data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '수정되었습니다.',
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getProductDetail'] });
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
