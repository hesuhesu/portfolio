import { useQuery } from '@tanstack/react-query';
import { getBoardApi } from '../../apis/게시판';
import { GetBoardApiForm } from '../../interfaces/게시판';

export const useGetBoard = (data: GetBoardApiForm) => {
  return useQuery({
    queryKey: ['getBoard', data],
    queryFn: () => getBoardApi(data),
    enabled: !!data?.page && !!data?.size,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
