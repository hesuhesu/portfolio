import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetOwnerAdminSettingsSchoolSearchApiForm,
  GetOwnerAdminSettingsSchoolSearchApiForm,
} from '../../../interface/owner-admin-settings';
import Filter from './features/Filter';
import List from './features/List';
import { useGetOwnerAdminSettingsSchoolSearch } from '../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsSchoolSearch';

const AdminPageTab11 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerAdminSettingsSchoolSearchApiForm,
  );
  const form = useForm<GetOwnerAdminSettingsSchoolSearchApiForm>({
    defaultValues: searchParams,
  });
  const { data: schoolSearchData, refetch } =
    useGetOwnerAdminSettingsSchoolSearch(searchParams);

  const onSubmit = (data: GetOwnerAdminSettingsSchoolSearchApiForm) => {
    // 검색 시 첫 페이지로 초기화해서 페이지네이션 기준을 일관되게 유지
    searchParamsNavigation('admin-page/tab-11', { ...data, pageNo: 1 }, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='학교 관리' />
        <Filter onSubmit={onSubmit} />
        <List
          getOwnerAdminSettingsSchoolSearchForm={schoolSearchData?.data?.result}
          searchParamsNavigation={searchParamsNavigation}
          searchParams={searchParams}
        />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab11;
