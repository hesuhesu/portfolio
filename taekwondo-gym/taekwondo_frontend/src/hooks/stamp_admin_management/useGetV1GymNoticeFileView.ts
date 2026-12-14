import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { gymInfo } from '../../common/state';
import { getV1GymNoticeImage } from '../../api/stamp_admin_management';
import { GetV1GymNoticeResForm } from '../../interface/stamp_admin_management';

export const useGetV1GymNoticeFileView = (data: GetV1GymNoticeResForm) => {
  const gym = useAtomValue(gymInfo);
  return useQuery({
    queryKey: ['getV1GymNoticeFileView', gym?.gymId, data?.seq],
    queryFn: () => getV1GymNoticeImage({ gym_id: gym!.gymId!, seq: data?.seq }),
    enabled: !!gym?.gymId && !!data?.seq && !!data?.file,
    select: (res) => (res?.status === 200 ? res?.data : null),
  });
};
