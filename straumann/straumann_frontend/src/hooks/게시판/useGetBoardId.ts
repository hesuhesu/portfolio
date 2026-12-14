import { useQuery } from '@tanstack/react-query';
import { getBoardIdApi } from '../../apis/게시판';
import { GetBoardIdApiForm } from '../../interfaces/게시판';

export const useGetBoardId = (data: GetBoardIdApiForm) => {
  return useQuery({
    queryKey: ['getBoardId', data.id],
    queryFn: () => getBoardIdApi(data),
    enabled: !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
