import { useQuery } from '@tanstack/react-query';
import { getExperienceApi } from '../../../api/experience';
import { ExperienceRequestType } from '../interface';

export const useGetExperience = (data: ExperienceRequestType) => {
  return useQuery({
    queryKey: ['getExperience', data],
    queryFn: () => getExperienceApi(data),
    enabled: !!data.franchiseId,
    select: (res) => res.data.result,
  });
};
