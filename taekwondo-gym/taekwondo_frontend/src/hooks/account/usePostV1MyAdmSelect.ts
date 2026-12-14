import { useQuery } from '@tanstack/react-query';
import {  PostV1MyAdmSelectApiForm } from '../../interface/account';
import { postV1MyAdmSelectApi } from '../../api/account';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const usePostV1MyAdmSelect = (data: PostV1MyAdmSelectApiForm) => {
  return useQuery({
    queryKey: ['postV1MyAdmSelect', data],
    queryFn: () => postV1MyAdmSelectApi(data),
    enabled: !!data?.g_master_id && !!data?.gym_id && !!data?.gym_adm_id,
    select: (res) => res?.data?.data ?? [],
  });
};
