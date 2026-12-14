import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerFrequencySearch } from '../../../hooks/owner-frequency/useGetOwnerFrequencySearch';
import {
  defaultGetOwnerFrequencySearchApiForm,
  GetOwnerFrequencySearchApiForm,
} from '../../../interface/owner-frequency';
import Filter from './features/Filter';
import List from './features/List';

const AdminPageTab3 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerFrequencySearchApiForm,
  );
  const form = useForm<GetOwnerFrequencySearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getOwnerFrequencySearch, refetch } =
    useGetOwnerFrequencySearch(searchParams);

  const onSubmit = (data: GetOwnerFrequencySearchApiForm) => {
    searchParamsNavigation('admin-page/tab-3', data, true);
    refetch();
  };
  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='다빈도 약품현황' />
        <Filter onSubmit={onSubmit} />
        <List getOwnerFrequencySearch={getOwnerFrequencySearch} />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab3;
