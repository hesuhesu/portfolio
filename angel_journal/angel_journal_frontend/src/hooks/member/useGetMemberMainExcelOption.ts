import { useQuery } from '@tanstack/react-query';
import { getMemberMainExcelOptionApi } from '../../api/member';

export const useGetMemberMainExcelOption = () => {
  return useQuery({
    queryKey: ['getMemberMainExcelOption'],
    queryFn: () => getMemberMainExcelOptionApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
