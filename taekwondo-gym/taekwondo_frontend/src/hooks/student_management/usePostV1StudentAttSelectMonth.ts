import { useQuery } from '@tanstack/react-query';
import { PostV1StudentAttSelectApiForm } from '../../interface/student_management';
import { postV1StudentAttSelectApi } from '../../api/student_management';

export const usePostV1StudentAttSelectMonth = (
  data: PostV1StudentAttSelectApiForm,
) => {
  const { student_id, gym_user_seq, gym_id, g_master_id, search_y, search_m } =
    data;

  return useQuery({
    queryKey: [
      'postV1StudentAttSelectMonth',
      student_id,
      gym_user_seq,
      gym_id,
      g_master_id,
      search_y,
      search_m,
    ],
    queryFn: () => postV1StudentAttSelectApi(data),
    enabled: !!g_master_id && !!gym_id,
    select: (res) => res?.data?.data ?? [],
  });
};
