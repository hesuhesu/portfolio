import { useQuery } from '@tanstack/react-query';
import { ScheduleCalendarApiForm } from '../interface';
import { postScheduleCalendarApi } from '../../../api/schedule';

export const usePostScheduleCalendar = (data: ScheduleCalendarApiForm) => {
  // FullCalendar datesSet이 채운 visible range가 있을 때만 조회
  const enabled =
    !!data.franchiseId && !!data.startDate?.trim() && !!data.endDate?.trim();

  return useQuery({
    queryKey: ['postScheduleCalendar', data],
    queryFn: () => postScheduleCalendarApi(data),
    enabled,
    select: (res) => res.data.result,
  });
};
