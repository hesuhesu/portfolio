import { useQuery } from '@tanstack/react-query';
import { getCommcodeSolutionApi } from '../../api/commcode';
import { GetCommcodeSolutionApiForm } from '../../interface/commcode';

export const useGetCommcodeSolution = (data: GetCommcodeSolutionApiForm) => {
  return useQuery({
    queryKey: ['getCommcodeSolution', data],
    queryFn: () => getCommcodeSolutionApi(data),
    enabled:
      !!data?.schoolOid &&
      !!data?.symptomCommcodeOidList &&
      !!data?.symptomNameList,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
