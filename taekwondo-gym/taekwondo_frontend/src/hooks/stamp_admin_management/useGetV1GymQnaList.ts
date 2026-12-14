import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../../common/state';
import { getV1GymNoticeListApi, getV1StudentInquiry } from '../../api/stamp_admin_management';
import { getV1GymInquiryListReq } from '../../api/service_admin_management';

export const useGetV1GymQnaList = () => {
  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  return useQuery({
    queryKey: ['getV1GymQnaList', gym?.gymId, jwt?.sub],
    queryFn: () => getV1StudentInquiry({ gym_id: gym?.gymId, g_master_id: jwt?.sub }),
    enabled: !!gym?.gymId && !!jwt?.sub,
    select: (res) => (res.status === 200 ? res?.data?.data?.info : []),
  });
};
