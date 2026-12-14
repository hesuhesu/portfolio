import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerUserAggregateSearch } from '../../../hooks/owner-user-aggregate/useGetOwnerUserAggregateSearch';
import {
  defaultGetOwnerUserAggregateSearchApiForm,
  GetOwnerUserAggregateSearchApiForm,
} from '../../../interface/owner-user-aggregate';
import Filter from './features/Filter';
import List1 from './features/List1';
import List2 from './features/List2';
import List3 from './features/List3';
import { useGetOwnerAdminSettingsUserRealCount } from '../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsUserRealCount';
import { useEffect } from 'react';

const AdminPageTab4 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerUserAggregateSearchApiForm,
  );
  const form = useForm<GetOwnerUserAggregateSearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getOwnerUserAggregateSearch, refetch } =
    useGetOwnerUserAggregateSearch(searchParams);

  // 실제 접속중인 사용자 수 조회
  const { data: realCount, refetch: fetchRealUser } =
    useGetOwnerAdminSettingsUserRealCount();

  useEffect(() => {
    fetchRealUser();
  }, []);

  const onSubmit = (data: GetOwnerUserAggregateSearchApiForm) => {
    searchParamsNavigation('admin-page/tab-4', data, true);
    refetch();
    fetchRealUser();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='접속자 집계(ID별)' />
        <Filter onSubmit={onSubmit} />
        <List1 getOwnerUserAggregateSearch={getOwnerUserAggregateSearch} realCount={realCount} />
        <List2 getOwnerUserAggregateSearch={getOwnerUserAggregateSearch} />
        <List3 getOwnerUserAggregateSearch={getOwnerUserAggregateSearch} realCount={realCount} />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab4;
