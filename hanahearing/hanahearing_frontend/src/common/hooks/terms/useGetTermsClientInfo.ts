import { useQuery } from '@tanstack/react-query';
import { getTermsClientInfoApi } from '../../../api/user/terms';
import { TermsClientInfoResponse } from '../../component/terms/types';

export const useGetTermsClientInfo = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ['getTermsClientInfo'],
    queryFn: getTermsClientInfoApi,
    enabled,
    select: (data): TermsClientInfoResponse | undefined => {
      const result = data?.data?.result || data?.data;
      return result;
    },
  });
};
