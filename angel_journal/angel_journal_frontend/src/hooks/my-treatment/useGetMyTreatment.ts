import { useQuery } from '@tanstack/react-query';
import { getMytreatmentApi } from '../../api/my-treatment';
import { GetMyTreatmentApiForm } from '../../interface/my-treatment';

export const useGetMyTreatment = (data: GetMyTreatmentApiForm) => {
  return useQuery({
    queryKey: ['getMyTreatment', data],
    queryFn: () => getMytreatmentApi(data),
    enabled: !!data?.schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
