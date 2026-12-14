import { useQuery } from '@tanstack/react-query';
import { getCommunityQnaApi } from '../../api/community';

export const useGetCommunityQna = ({
  key,
  page = 5,
}: {
  key: string;
  page: number;
}) => {
  return useQuery({
    queryKey: ['getCommunityQna', key, page],
    queryFn: () => getCommunityQnaApi({ type: key, page: page }),
    enabled: key === 'NOTICE' || key === 'QNA',
    select: (data) => data?.data?.result ?? [],
  });
};
