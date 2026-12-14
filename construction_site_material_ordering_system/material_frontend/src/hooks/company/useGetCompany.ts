import { useQuery } from '@tanstack/react-query';
import { getCompanyApi } from '../../api/company';
import { GetCompanyApiForm } from '../../interface/company';

export const useGetCompany = (data: GetCompanyApiForm) => {
  return useQuery({
    queryKey: ['getCompany', data],
    queryFn: () => getCompanyApi(data),
    enabled: !!data.gubun && !!data.keyword,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
