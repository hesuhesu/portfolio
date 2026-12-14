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

export const useGetV1GymQnaFileView = (seq: number) => {
  const gym = useAtomValue(gymInfo);
  return useQuery({
    queryKey: ['getV1GymQnaFileView', gym?.gymId, seq],
    queryFn: () => getV1StudentInquiryImage({ gym_id: gym!.gymId!, seq: seq }),
    enabled: !!gym?.gymId && !!seq && seq >= 0,
    select: (res) => (res.status === 200 ? res?.data : null),
  });
};
