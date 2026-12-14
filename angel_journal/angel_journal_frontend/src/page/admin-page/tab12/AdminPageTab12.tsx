import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerAdminSettingsSchoolWaiting } from '../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsSchoolWaiting';
import { GetOwnerAdminSettingsSchoolSearchApiForm } from '../../../interface/owner-admin-settings';
import Filter from './features/Filter';
import List from './features/List';

const AdminPageTab12 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    keyword: '',
  });
  const form = useForm<{ keyword: string }>({
    defaultValues: searchParams,
  });
  const { data: getOwnerAdminSettingsSchoolWaiting, refetch } =
    useGetOwnerAdminSettingsSchoolWaiting(searchParams.keyword);

  const onSubmit = (data: GetOwnerAdminSettingsSchoolSearchApiForm) => {
    searchParamsNavigation('admin-page/tab-12', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='승인 대기 학교 관리' />
        <Filter onSubmit={onSubmit} />
        <List
          getOwnerAdminSettingsSchoolWaiting={
            getOwnerAdminSettingsSchoolWaiting
          }
        />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab12;
