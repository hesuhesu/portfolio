import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateReturnsStatusApi } from '../../../../api/returns';
import { ReturnsUpdateStatusType } from '../../interface';
import { useModal } from '../../../../common/hooks/useModal';

export default function useUpdateReturnsStatus(closeCallback?: () => any) {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: ReturnsUpdateStatusType) => updateReturnsStatusApi(data),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getReturnsDetail'] });
            qc.invalidateQueries({ queryKey: ['getReturnsList'] });

            closeCallback && closeCallback();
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
