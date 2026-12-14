import { useQuery } from '@tanstack/react-query';
import { GetSchoolSearchApiForm } from '../../interface/school';
import { getSchoolSearchApi } from '../../api/school';

export const useGetSchoolSearch = (data: GetSchoolSearchApiForm) => {
  return useQuery({
    queryKey: ['getSchoolSearch', data],
    queryFn: () => getSchoolSearchApi(data),
    // enabled: !!,
    select: (data) => data?.data?.result ?? [],
  });
};
