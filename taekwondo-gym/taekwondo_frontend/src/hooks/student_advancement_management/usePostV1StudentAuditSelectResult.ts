import { useQuery } from '@tanstack/react-query';
import { postV1StudentAuditSelectResultApi } from '../../api/student_audit_management';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const usePostV1StudentAuditSelectResult = ({
  g_master_id,
  gym_id,
}: {
  g_master_id: string | null;
  gym_id: string | null;
}) => {
  return useQuery({
    queryKey: ['postV1StudentAuditSelectResult', g_master_id, gym_id],
    queryFn: () => postV1StudentAuditSelectResultApi(g_master_id, gym_id),
    enabled: !!g_master_id && !!gym_id,
    select: (res) => res?.data?.data ?? [],
  });
};
