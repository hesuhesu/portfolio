import { useQuery } from '@tanstack/react-query';
import { getV1CommonGymBdgTmpViewApi } from '../../api/common';

export const useGetV1CommonGymBdgTmpView = ({ gym_id, bdg_nm} : {gym_id: string; bdg_nm: string}) => {
  return useQuery({
    queryKey: ['getV1CommonGymBdgTmpView', gym_id, bdg_nm],
    queryFn: () => getV1CommonGymBdgTmpViewApi(gym_id, bdg_nm),
    select: (data) => data?.data?.data ?? [],
  });
};
