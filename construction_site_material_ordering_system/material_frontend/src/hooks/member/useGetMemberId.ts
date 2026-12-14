import { useQuery } from '@tanstack/react-query';
import { getMemberIdApi } from '../../api/member';

export const useGetMemberId = ({
  id,
  siteId,
  teamId,
}: {
  id: number;
  siteId: number;
  teamId: number | null;
}) => {
  return useQuery({
    queryKey: ['getMemberId', id, siteId, teamId],
    queryFn: () => getMemberIdApi({ id: id, siteId: siteId, teamId: teamId }),
    enabled: !!id && !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
