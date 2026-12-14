import { useQuery } from '@tanstack/react-query';
import { postV1MySelectApi } from '../../api/master_management';

export const usePostV1MySelect = ({
  g_master_id,
  g_master_eml,
}: {
  g_master_id: string | null;
  g_master_eml: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1MySelect', g_master_id, g_master_eml],
    queryFn: () => postV1MySelectApi(g_master_id, g_master_eml),
    enabled: !!g_master_id && !!g_master_eml,
    select: (data) => data?.data?.data ?? [],
  });
};
