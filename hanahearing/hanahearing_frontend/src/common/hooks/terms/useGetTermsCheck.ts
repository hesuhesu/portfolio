import { useQuery } from '@tanstack/react-query';
import { getTermsCheckApi } from '../../../api/user/terms';
import { TermsCheckResponse } from '../../component/terms/types';

export const useGetTermsCheck = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ['getTermsCheck'],
    queryFn: getTermsCheckApi,
    enabled,
    select: (data): TermsCheckResponse | undefined => {
      const result = data?.data?.result || data?.data;
      return result;
    },
  });
};
