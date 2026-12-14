import { useQuery } from '@tanstack/react-query';
import { getFranchiseApi2 } from '../../../../api/franchise/main';

type ParamType = {
  showDisabled?: boolean;
};

export const useGetFranchise2 = (param: ParamType = {}) => {
  return useQuery({
    queryKey: ['getFranchise2', param.showDisabled],
    queryFn: () => getFranchiseApi2(param),
    select: (data) => data?.data?.result ?? [],
  });
};
