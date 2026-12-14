import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerTreatmentSearch } from '../../../hooks/owner-treatment/useGetOwnerTreatmentSearch';
import {
  defaultGetOwnerTreatmentSearchApiForm,
  GetOwnerTreatmentSearchApiForm,
} from '../../../interface/owner-treatment';
import Filter from './features/Filter';
import List from './features/List';

const AdminPageTab6 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerTreatmentSearchApiForm,
  );
  const form = useForm<GetOwnerTreatmentSearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getOwnerTreatmentSearch, refetch } =
    useGetOwnerTreatmentSearch(searchParams);

  const onSubmit = (data: GetOwnerTreatmentSearchApiForm) => {
    searchParamsNavigation('admin-page/tab-6', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='기간별 처치 누적 집계' />
        <Filter onSubmit={onSubmit} />
        <List getOwnerTreatmentSearch={getOwnerTreatmentSearch} />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab6;
