import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { GetSurveyApiForm } from '../interface';
import { getSurveyApi } from '../../../../api/board/survey';

export const useGetSurvey = (data: GetSurveyApiForm) => {
  const [urlSearchParams] = useSearchParams();

  // URL에서 page 읽음 (PaginationMain이 ?page=X 형식으로 설정)
  const page = Number(urlSearchParams.get('page')) || data.pageNo || 1;

  // API 요청 시 page를 pageNo로 맵핑
  const apiData = { ...data, pageNo: page };

  return useQuery({
    queryKey: ['getSurvey', apiData],
    queryFn: async () => {
      const res = await getSurveyApi(apiData);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '조회 실패');
    },
    enabled: !!data?.userId,
  });
};
