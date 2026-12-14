import { useMutation } from '@tanstack/react-query';
import { putProductDetailDisableApi } from '../../../../../api/product/management';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

export const usePutProductDetailDisable = (closeCallback?: () => any) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: number) => putProductDetailDisableApi(data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '삭제되었습니다.',
          closeAction: () => {
            if (closeCallback) {
              closeCallback();
            } else {
              goToNavigation('product/management', {}, false);
            }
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
