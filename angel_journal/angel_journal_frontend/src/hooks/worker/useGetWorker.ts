import { useQuery } from '@tanstack/react-query';
import { getWorkerApi } from '../../api/worker';
import { GetWorkerApiForm } from '../../interface/worker';
import { useGetAdminProgramManagement } from '../admin-program-management/useGetAdminProgramManagement';

export const useGetWorker = (data: GetWorkerApiForm) => {
  return useQuery({
    queryKey: ['getWorker', data],
    queryFn: () => getWorkerApi(data),
    enabled: !!data?.schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
