import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../../common/state';
import {
  getV1GymGymInfoImageViewApi,
  getV1GymNoticeListApi,
  getV1StudentInquiry,
  getV1StudentInquiryImage,
} from '../../api/stamp_admin_management';
import {
  getV1GymInquiryFileView,
  getV1GymInquiryListReq,
} from '../../api/service_admin_management';

export const useGetV1GymInquiryList = () => {
  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);
  return useQuery({
    queryKey: ['getV1GymInquiryList', gym?.gymId, jwt?.sub],
    queryFn: () => getV1GymInquiryListReq({ gym_id: gym?.gymId!, g_master_id: jwt?.sub! }),
    enabled: !!gym?.gymId && !!jwt?.sub,
    select: (res) => (res.status === 200 ? res?.data?.data?.info : []),
  });
};
