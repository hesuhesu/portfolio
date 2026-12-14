import { useMutation } from '@tanstack/react-query';
import { insertReturnsApi } from '../../../../api/returns';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export default function useInsertReturns() {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: any) => insertReturnsApi(data),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            goToNavigation(`returns/management/${data.result}`, {}, false);
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
        });
      }
    },
    onError: (err: any) => {
      const data = err.data;

      console.error('error: ', err);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
      });
    },
  });

  return { mutate, mutateAsync };
}
