import { useQuery } from '@tanstack/react-query';
import { getV1StudentResultBdgImgViewApi } from '../../api/student_audit_management';

export const useGetV1StudentResultBdgImgView = (bdg_id: string | null) => {
  return useQuery({
    queryKey: ['getV1StudentResultBdgImgView', bdg_id],
    queryFn: () => getV1StudentResultBdgImgViewApi(bdg_id),
    enabled: !!bdg_id,
  });
};
