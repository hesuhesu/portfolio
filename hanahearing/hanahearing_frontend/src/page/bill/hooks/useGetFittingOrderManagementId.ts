import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getFittingOrderManagementIdApi } from '../../../api/bill/management';

export const useGetFittingOrderManagementId = (): UseQueryResult<any> => {
  const { id: insuranceAccessoryId } = useParams<{
    id: string;
  }>();
  return useQuery({
    queryFn: () => getFittingOrderManagementIdApi(Number(insuranceAccessoryId)),
    queryKey: ['getFittingOrderManagementId'],
    select: (data) => data?.data?.result ?? null,
    enabled: Number(insuranceAccessoryId) > 0,
  });
};
