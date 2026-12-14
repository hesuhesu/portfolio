import { useQuery } from '@tanstack/react-query';
import { ScheduleCardApiForm } from '../interface';
import { postScheduleCardApi } from '../../../api/schedule';
import { DefaultResType } from '../../../common/types/response';

export const usePostScheduleCard = (data: ScheduleCardApiForm) => {
  return useQuery({
    queryKey: ['postScheduleCard', data],
    queryFn: () => postScheduleCardApi(data),
    enabled: !!data.franchiseId,
    select: (res) => res?.data?.result ?? [],
  });
};
