import { useQuery } from '@tanstack/react-query';
import { getExperienceIdApi } from '../../../api/experience';

export const useGetExperienceId = (id: number) => {
  return useQuery({
    queryKey: ['getExperience', id],
    queryFn: () => getExperienceIdApi(id),
    enabled: !!id,
    select: (res) => res.data.result ?? [],
  });
};
