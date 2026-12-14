import { useQuery } from '@tanstack/react-query';
import { getContractDetailIdApi } from '../../apis/계약';
import { GetContractDetailIdApiForm } from '../../interfaces/계약';

export const useGetContractDetailId = (data: GetContractDetailIdApiForm) => {
  return useQuery({
    queryKey: ['getContractDetailId', data],
    queryFn: () => getContractDetailIdApi(data),
    enabled: !!data?.id,
    select: (data) => data?.data?.result ?? [],
  });
};
