import { useQuery } from '@tanstack/react-query';
import { getV1CommonGymStudentExcelFileApi } from '../../api/common';

export const useGetV1CommonGymStudentExcelFile = () => {
  return useQuery({
    queryKey: ['getV1CommonGymStudentExcelFile'],
    queryFn: () => getV1CommonGymStudentExcelFileApi(),
    enabled: false,
  });
};
