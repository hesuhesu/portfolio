import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetOwnerSymptomSearchApiForm,
  GetOwnerSymptomSearchApiForm,
} from '../../../interface/owner-symptom';
import Filter from './features/Filter';
import List from './features/List';
import { useGetOwnerSymptomSearch } from '../../../hooks/owner-symptom/useGetOwnerSymptomSearch';

const AdminPageTab5 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerSymptomSearchApiForm,
  );
  const form = useForm<GetOwnerSymptomSearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getOwnerSymptomSearch, refetch } =
    useGetOwnerSymptomSearch(searchParams);

  const onSubmit = (data: GetOwnerSymptomSearchApiForm) => {
    searchParamsNavigation('admin-page/tab-5', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='기간별 병명 누적 집계' />
        <Filter onSubmit={onSubmit} />
        <List
          getOwnerSymptomSearch={getOwnerSymptomSearch}
          searchParams={searchParams}
        />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab5;
