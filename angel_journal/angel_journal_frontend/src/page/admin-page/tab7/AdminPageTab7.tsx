import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerAdminSettingsUserSearch } from '../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsUserSearch';
import {
  defaultGetOwnerAdminSettingsUserSearchApiForm,
  GetOwnerAdminSettingsUserSearchApiForm,
} from '../../../interface/owner-admin-settings';
import Filter from './features/Filter';
import List from './features/List';
import { useGetOwnerAdminSettingsUserRealCount } from '../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsUserRealCount';
import { useEffect } from 'react';
import { useGetOwnerUserAggregateSearch } from '../../../hooks/owner-user-aggregate/useGetOwnerUserAggregateSearch';
import { defaultGetOwnerUserAggregateSearchApiForm } from '../../../interface/owner-user-aggregate';

const AdminPageTab7 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerAdminSettingsUserSearchApiForm,
  );
  const form = useForm<GetOwnerAdminSettingsUserSearchApiForm>({
    defaultValues: searchParams,
  });

  // 접속중인 계정 수 계산
  const { data: realCount, refetch: fetchRealUser } =
    useGetOwnerAdminSettingsUserRealCount();

  // 금일 접속자 수 조회 (접속자 집계 API 사용)
  const { data: getOwnerUserAggregateSearch } =
    useGetOwnerUserAggregateSearch(defaultGetOwnerUserAggregateSearchApiForm);

  useEffect(() => {
    fetchRealUser();
  }, []);

  const { data: getOwnerAdminSettingsUserSearchForm, refetch } =
    useGetOwnerAdminSettingsUserSearch(searchParams);

  const onSubmit = (data: GetOwnerAdminSettingsUserSearchApiForm) => {
    searchParamsNavigation('admin-page/tab-7', data, true);
    refetch();
    fetchRealUser();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='회원정보 관리' />
        <Filter onSubmit={onSubmit} fetchRealUser={fetchRealUser} />
        <List
          getOwnerAdminSettingsUserSearchForm={
            getOwnerAdminSettingsUserSearchForm
          }
          searchParamsNavigation={searchParamsNavigation}
          searchParams={searchParams}
          realCount={realCount}
          todayVisitors={
            getOwnerUserAggregateSearch?.statSummary?.todayVisitors ?? 0
          }
        />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab7;
