import { useQuery } from '@tanstack/react-query';
import { getRepairIdApi } from '../../../../api/repair/repairManagementController';
import { useEffect } from 'react';
import { useModal } from '../../../../common/hooks/useModal';

export default function useGetRepairId(
  repairId: number,
  errorCallback = () => {},
) {
  const { handleModal } = useModal();

  const result = useQuery({
    queryKey: ['getRepairId', repairId],
    queryFn: () => getRepairIdApi(repairId),
    enabled: !!repairId,
    select: (data) => data?.data?.result ?? [],
    retry: false,
  });

  const { error } = result;

  useEffect(() => {
    if (error) {
      handleModal({
        isOpen: true,
        contents: error?.message,
        type: 'alert',
        closeAction: () => errorCallback(),
      });
    }
  }, [error]);

  return result;
}
