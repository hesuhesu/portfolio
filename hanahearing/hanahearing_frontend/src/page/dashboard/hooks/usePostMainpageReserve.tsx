import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CustomerMiddleReserveType } from '../../customer/detail/middle/interface';
import { useModal } from '../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';
import { postCustomerMiddleReserveApi } from '../../../api/customer/middleReserve';

export default function usePostMainpageReserve({
  depth = 2,
  onModalClose,
}: {
  depth?: number;
  onModalClose?: () => void;
}) {
  const { handleModal, resetModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: CustomerMiddleReserveType) =>
      postCustomerMiddleReserveApi(param),
    onSuccess: (res) => {
      const data = res.data;
      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({
              queryKey: ['postMainpageCalendar', customerId],
            });
            if (onModalClose) onModalClose();
            resetModal(depth - 1);
          },
          depth: depth,
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          depth: depth,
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
        depth: depth,
      });
    },
  });

  return { mutate, mutateAsync };
}
