import { useQuery } from '@tanstack/react-query';
import { getSchoolSchoolOidWorkerApi } from '../../api/kio-api';
import { GetSchoolSchoolOidWorkerApiForm } from '../../interface/school';

export const useGetSchoolSchoolOidWorker = (
  data: GetSchoolSchoolOidWorkerApiForm,
) => {
  return useQuery({
    queryKey: ['getSchoolSchoolOidWorker', data],
    queryFn: () => getSchoolSchoolOidWorkerApi(data),
    enabled: !!data?.schoolOid && !!data?.category,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
