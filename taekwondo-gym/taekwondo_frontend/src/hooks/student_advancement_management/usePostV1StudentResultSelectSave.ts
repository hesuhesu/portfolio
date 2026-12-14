import { useQuery } from '@tanstack/react-query';
import { postV1StudentResultSelectSaveApi } from '../../api/student_audit_management';
import { PostV1StudentResultSelectSaveApiForm } from '../../interface/student_audit_management';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const usePostV1StudentResultSelectSave = (data: PostV1StudentResultSelectSaveApiForm) => {
  return useQuery({
    queryKey: ['postV1StudentResultSelectSave', data],
    queryFn: () => postV1StudentResultSelectSaveApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id,
    select: (res) => res?.data?.data ?? [],
  });
};
