import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { getMainpageMemoApi } from '../../../api/dashboard/dashboard';
import { franchiseIdAtom } from '../../../common/state';
import { MainpageMemo, PostMainpageCalendarApiForm } from '../interface';

export const useGetMainpageMemo = (data: PostMainpageCalendarApiForm) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const queryData = {
    franchiseId: franchiseId ?? 0,
    startDate: data.startDate,
    endDate: data.endDate,
  };
  return useQuery({
    queryKey: ['getMainpageMemo', queryData],
    queryFn: () => getMainpageMemoApi(queryData),
    enabled: !!franchiseId,
    select: (res) => res.data.result as MainpageMemo[] | undefined,
  });
};
