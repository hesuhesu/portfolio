import { useQuery } from '@tanstack/react-query';
import { getOwnerRoomSearchApi } from '../../api/owner-room';
import {
  GetOwnerRoomSearchApiForm,
  GetOwnerRoomSearchForm,
} from '../../interface/owner-room';

export const useGetOwnerRoomSearch = (data: GetOwnerRoomSearchApiForm) => {
  return useQuery({
    queryKey: ['getOwnerRoomSearch', data],
    queryFn: () => getOwnerRoomSearchApi(data),
    enabled: data.targets.length > 0 && !!data.startDate && !!data.endDate,
    select: (res): GetOwnerRoomSearchForm | null => res?.data?.result ?? null,
  });
};
