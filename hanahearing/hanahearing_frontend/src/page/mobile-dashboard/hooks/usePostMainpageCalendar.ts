import { useQuery } from '@tanstack/react-query';
import { PostMainpageCalendarApiForm } from '../interface';
import { postMainpageCalendarApi } from '../../../api/dashboard/dashboard';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';

export const usePostMainpageCalendar = (data: PostMainpageCalendarApiForm) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const queryData = {
    ...data,
    franchiseId: franchiseId ?? 0,
  };
  return useQuery({
    queryKey: ['postMainpageCalendar', queryData],
    queryFn: () => postMainpageCalendarApi(queryData),
    enabled: !!queryData.franchiseId,
    select: (res) => res.data.result,
  });
};
