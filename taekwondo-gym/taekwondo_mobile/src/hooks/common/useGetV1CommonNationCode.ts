import { useQuery } from '@tanstack/react-query';
import { getV1CommonNationCodeApi } from '../../api/common';

export const useGetV1CommonNationCode = () => {
  return useQuery({
    queryKey: ['getV1CommonNationCode'],
    queryFn: () => getV1CommonNationCodeApi(),
    select: (data) => data?.data ?? [],
  });
};
