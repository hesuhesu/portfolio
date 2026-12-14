import { useQuery } from '@tanstack/react-query';
import { getBoardResourceResourcesIdApi } from '../../../../api/board/library';

export const useGetBoardResourceResourcesId = (resourcesId: number) => {
  return useQuery({
    queryKey: ['getBoardResourceResourcesId', resourcesId],
    queryFn: () => getBoardResourceResourcesIdApi(resourcesId),
    enabled: !!resourcesId,
    select: (data) => data?.data?.result ?? [],
  });
};
