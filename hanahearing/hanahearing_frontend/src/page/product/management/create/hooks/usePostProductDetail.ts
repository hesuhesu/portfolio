import { useMutation } from '@tanstack/react-query';
import { postProductDetailApi } from '../../../../../api/product/management';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

export const usePostProductDetail = (closeCallback?: () => any) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: FormData) => postProductDetailApi(data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '등록되었습니다.',
          closeAction: () => {
            goToNavigation(
              res.result.id
                ? `product/management/${res.result.id}`
                : 'product/management',
              {},
              false,
            );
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
