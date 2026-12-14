import { useQuery } from '@tanstack/react-query';
import { findTermApi } from '../../../../api/login/SignUp';
import { TermsData } from '../../interface/sign_up';

export const useFindTerm = () => {
  return useQuery({
    queryKey: ['findTerm'],
    queryFn: findTermApi,
    select: (data): TermsData[] => data?.data?.result ?? [],
  });
};
