import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postFittingOrderManagementDocumentsApi } from '../../../api/bill/management';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';
import { InsuranceDocumentReq } from '../interface/management';
import { useModal } from '../../../common/hooks/useModal';

export const usePostFittingOrderManagementDocuments = () => {
  const { handleModal } = useModal();
  const [selectedFranchiseId] = useAtom(franchiseIdAtom);
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: InsuranceDocumentReq) =>
      postFittingOrderManagementDocumentsApi({
        ...data,
        franchiseId: selectedFranchiseId,
      }),
    onSuccess: (res) => {
      const data = res.data;
      if (data.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: data.message,
          closeAction: () => {
            qc.invalidateQueries({
              queryKey: ['getFittingOrderManagementSearch'],
            });
          },
          depth: 3,
        });
        return true;
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
          depth: 3,
        });
        return false;
      }
    },
    onError: (err: any) => {
      const data = err.data;

      console.error('error: ', err);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
        depth: 3,
      });
      return false;
    },
  });

  return { mutate, mutateAsync };
};
