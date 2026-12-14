import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../../common/state';
import { getV1GymNoticeListApi } from '../../api/stamp_admin_management';

export const useGetV1GymNoticeList = () => {
  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  return useQuery({
    queryKey: ['getV1GymNoticeList', gym?.gymId, jwt?.sub],
    queryFn: () => getV1GymNoticeListApi(gym!.gymId, jwt!.sub),
    enabled: !!gym?.gymId && !!jwt?.sub,
    select: (res) => {
      if (res.status === 200) {
        return res?.data?.data?.info;
        // const now = new Date();
        // now.setHours(0, 0, 0, 0); // 시간 제거
        //
        // return res?.data?.data?.info.filter((e: GetV1GymNoticeResForm) => {
        //   // 시작일 처리
        //   let start: Date | null = null;
        //   if (e.display_start_ymd) {
        //     const [sy, sm, sd] = e.display_start_ymd.split('-').map(Number);
        //     start = new Date(sy, sm - 1, sd);
        //     start.setHours(0, 0, 0, 0);
        //   }
        //
        //   // 종료일 처리
        //   let end: Date | null = null;
        //   if (e.display_end_ymd) {
        //     const [ey, em, ed] = e.display_end_ymd.split('-').map(Number);
        //     end = new Date(ey, em - 1, ed);
        //     end.setHours(0, 0, 0, 0);
        //   }
        //
        //   return (start === null || start <= now) && (end === null || now <= end);
        // });
      }
      return [];
    },
  });
};
