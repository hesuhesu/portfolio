import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import {
  defaultGetMedicineStockApiForm,
  GetMedicineStockApiForm,
} from '../../../interface/medicine';
import Filter from './features/Filter';
import List from './features/List';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useGetMedicineStock } from '../../../hooks/medicine/useGetMedicineStock';
import { useEffect } from 'react';

const MedicineManagementTab2 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetMedicineStockApiForm,
    schoolOid: school?.oid ?? null,
  });
  const form = useForm<GetMedicineStockApiForm>({
    defaultValues: searchParams,
  });

  const { data: getMedicineStock, refetch } = useGetMedicineStock(searchParams);

  useEffect(() => {
    if (!school) return;

    form.reset({
      ...searchParams,
      schoolOid: school.oid,
    });

    searchParamsNavigation(
      'medicine-management/tab-2',
      {
        ...searchParams,
        schoolOid: school.oid,
      },
      true,
    );
  }, [school]);

  const onSubmit = (data: GetMedicineStockApiForm) => {
    searchParamsNavigation('medicine-management/tab-2', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='약품관리' menu2='약품현황 및 재고' />
        <Filter onSubmit={onSubmit} />
        <List getMedicineStock={getMedicineStock} />
      </div>
    </FormProvider>
  );
};

export default MedicineManagementTab2;
