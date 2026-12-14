import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getInsuranceFranchiseIdFaxNumberApi } from '../../../../api/insurance/device';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';

export const useGetInsuranceFranchiseIdFaxNumber =
  (): UseQueryResult<string> => {
    const [franchiseId] = useAtom(franchiseIdAtom);
    return useQuery({
      queryFn: () => getInsuranceFranchiseIdFaxNumberApi(Number(franchiseId)),
      queryKey: [
        'getInsuranceAccessoryDetail',
        'getInsuranceAccessoryDetail',
        franchiseId,
      ],
      select: (data) => data?.data?.result ?? null,
      enabled: !!franchiseId,
    });
  };
