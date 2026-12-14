import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsUserSearchApi } from '../../api/owner-admin-settings';
import { GetOwnerAdminSettingsUserSearchApiForm } from '../../interface/owner-admin-settings';

export const useGetOwnerAdminSettingsUserSearch = (
  data: GetOwnerAdminSettingsUserSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsUserSearch', data],
    queryFn: () =>
      getOwnerAdminSettingsUserSearchApi({
        ...data,
        keyword: data?.keyword?.trim() ? data.keyword : null,
        dbsts: data?.dbsts?.trim() ? data.dbsts : null,
      }),
    // enabled: !!data?.schoolOid && !!data?.schoolSub,
    // 페이지 이동 중 기존 데이터를 유지해 페이지 버튼/목록이 사라지지 않게 처리
    placeholderData: keepPreviousData,
    select: (data) => data?.data?.result ?? [],
  });
};
