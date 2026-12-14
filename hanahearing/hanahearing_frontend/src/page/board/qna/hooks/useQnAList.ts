import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { QnAListApiForm } from '../interface';
import { QnAListApi } from '../../../../api/board/qna';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';

export const useQnAList = (data: QnAListApiForm) => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [urlSearchParams] = useSearchParams();

  // URL에서 page 읽음 (PaginationMain이 ?page=X 형식으로 설정)
  const page = Number(urlSearchParams.get('page')) || data.pageNo || 1;

  // API 요청 시 page를 pageNo로 맵핑. 본부(role=1)일 때 전체(-1/null) → 9999
  const apiData = {
    ...data,
    pageNo: page,
    startAt: data?.startAt + 'T00:00:00',
    endAt: data?.endAt + 'T23:59:59.999',
    userId: jwt?.role === '3' && jwt?.userId ? Number(jwt.userId) : undefined,
    franchiseId:
      jwt?.role === '1'
        ? data.franchiseId === -1 || data.franchiseId == null
          ? 9999
          : data.franchiseId
        : (franchiseId ?? null),
  };

  return useQuery({
    queryKey: ['postQnAList', apiData],
    queryFn: async () => {
      const res = await QnAListApi(apiData);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '조회 실패');
    },
    enabled: !!data?.pageNo && !!jwt?.userId,
  });
};
