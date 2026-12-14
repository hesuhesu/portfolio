import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postInventoryStatusApi } from '../../../../../../../api/inventory/inventory';
import { InventoryStatusParamType } from '../../../../interface/inventory';
import { useModal } from '../../../../../../../common/hooks/useModal';

export default function usePostInventoryStatus() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: InventoryStatusParamType) =>
      postInventoryStatusApi(data),
    onSuccess: (r) => {
      const res = r.data;

      if (res.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: '수정되었습니다.',
          depth: 3,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getInventory'] });
            qc.invalidateQueries({ queryKey: ['getInventoryHistory'] });
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: res.message,
          depth: 3,
        });
      }
    },
  });

  return { mutate, mutateAsync };
}
