import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { gymInfo } from '../../common/state';
import { getV1GymInquiryFileView } from '../../api/service_admin_management';
import { GetV1GymInquiryListRes } from '../../interface/service_admin_management';

export const useGetV1GymInquiryFileView = (data: GetV1GymInquiryListRes) => {
  const gym = useAtomValue(gymInfo);
  return useQuery({
    queryKey: ['getV1GymInquiryFileView', gym?.gymId, data?.FILE_LIST?.[0]?.INQFR_SEQ],
    queryFn: () =>
      getV1GymInquiryFileView({ gym_id: gym!.gymId!, inqfr_seq: data?.FILE_LIST?.[0]?.INQFR_SEQ! }),
    enabled: !!gym?.gymId && !!data?.FILE_LIST?.[0]?.INQFR_SEQ,
    select: (res) => {
      if (res.status === 200) {
        const blob = new Blob([res?.data], { type: 'image/png' });
        return URL.createObjectURL(blob);
      }

      return null;
    },
  });
};
