import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteReserveReserveIdApi } from '../../../../../api/customer/middleReserve';
import { useModal } from '../../../../../common/hooks/useModal';

export default function useDeleteReserveReserveId() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (reserveId: number) => deleteReserveReserveIdApi(reserveId),
    onSuccess: (res) => {
      const data = res.data;

      if (data.code === '0000') {
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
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
}
