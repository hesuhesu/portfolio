import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsSchoolSearchApi } from '../../api/owner-admin-settings';
import { GetOwnerAdminSettingsSchoolSearchApiForm } from '../../interface/owner-admin-settings';

export const useGetOwnerAdminSettingsSchoolSearch = (
  params: GetOwnerAdminSettingsSchoolSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsSchoolSearch', params],
    queryFn: () => getOwnerAdminSettingsSchoolSearchApi(params),
    // 페이지 이동 중 기존 데이터를 유지해서 페이지 버튼/목록 깜빡임 방지
    placeholderData: keepPreviousData,
    enabled: !!params.limit,
  });
};
