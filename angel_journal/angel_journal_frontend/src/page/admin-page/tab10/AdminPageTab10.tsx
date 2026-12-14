import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerMedicineRequest } from '../../../hooks/owner-medicine/useGetOwnerMedicineRequest';
import {
  defaultGetOwnerMedicineRequestApiForm,
  GetOwnerMedicineRequestApiForm,
} from '../../../interface/owner-medicine';
import Filter from './features/Filter';
import List from './features/List';

const AdminPageTab10 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetOwnerMedicineRequestApiForm,
  );
  const form = useForm<GetOwnerMedicineRequestApiForm>({
    defaultValues: searchParams,
  });

  const { data: getOwnerMedicineRequest, refetch } =
    useGetOwnerMedicineRequest(searchParams);

  const onSubmit = (data: GetOwnerMedicineRequestApiForm) => {
    searchParamsNavigation('admin-page/tab-10', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='관리자페이지' menu2='의약품 등록 요청 관리' />
        <Filter onSubmit={onSubmit} />
        <List getOwnerMedicineRequest={getOwnerMedicineRequest} />
      </div>
    </FormProvider>
  );
};

export default AdminPageTab10;
