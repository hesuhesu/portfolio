import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import Filter from './features/Filter';
import List from './features/List';
import {
  defaultGetOwnerMedicineSearchApiForm,
  GetOwnerMedicineSearchApiForm,
} from '../../../interface/owner-medicine';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerMedicineSearch } from '../../../hooks/owner-medicine/useGetOwnerMedicineSearch';

const AdminPageTab2 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerMedicineSearchApiForm,
  );
  const form = useForm<GetOwnerMedicineSearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getOwnerMedicineSearch, refetch } =
    useGetOwnerMedicineSearch(searchParams);

  const onSubmit = (data: GetOwnerMedicineSearchApiForm) => {
    searchParamsNavigation('admin-page/tab-2', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='전국 약품별 이용현황' />
        <Filter onSubmit={onSubmit} />
        <List getOwnerMedicineSearch={getOwnerMedicineSearch} />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab2;
