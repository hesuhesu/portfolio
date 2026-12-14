import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { PostBoardResourceListApiForm } from '../interface';
import { postBoardResourceListApi } from '../../../../api/board/library';

export const usePostBoardResourceList = (
  data: PostBoardResourceListApiForm,
) => {
  const [urlSearchParams] = useSearchParams();

  // URL에서 page 읽음 (PaginationMain이 ?page=X 형식으로 설정)
  const page = Number(urlSearchParams.get('page')) || data.pageNo || 1;

  const apiData = {
    ...data,
    pageNo: page,
    startAt: data?.startAt + 'T00:00:00Z',
    endAt: data?.endAt + 'T23:59:59.999Z',
  };

  return useQuery({
    queryKey: ['postBoardResourceList', apiData],
    queryFn: async () => {
      const res = await postBoardResourceListApi(apiData);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '조회 실패');
    },
    enabled: !!data?.pageNo,
  });
};
