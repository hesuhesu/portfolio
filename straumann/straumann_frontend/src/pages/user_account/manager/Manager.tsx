import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetManageAuthSales } from '../../../hooks/계정관리/useGetManageAuthSales';
import {
  defaultGetManageAuthSalesApiForm,
  GetManageAuthSalesApiForm,
  GetManageAuthVendorApiForm,
} from '../../../interfaces/계정관리';
import Filter from './features/Filter';
import List from './features/List';

const Manager = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetManageAuthSalesApiForm,
  );
  const form = useForm<GetManageAuthSalesApiForm>({
    defaultValues: defaultGetManageAuthSalesApiForm,
  });

  const { data: getManageAuthSales, isFetched } =
    useGetManageAuthSales(searchParams);

  const [selectedCodes, setSelectedCodes] = useState<Set<string>>(new Set());

  const onSubmit = (data: GetManageAuthVendorApiForm) => {
    searchParamsNavigation('user/account/manager', { ...data, page: 1 }, true);
    setSelectedCodes(new Set());
  };

  return (
    <FormProvider {...form}>
      {isFetched && (
        <div className='fadeIn-1'>
          <h3 className='title web'>사용자 계정 관리</h3>
          <Filter onSubmit={onSubmit} />
          <List
            getManageAuthSales={getManageAuthSales}
            searchParams={searchParams}
            selectedCodes={selectedCodes}
            setSelectedCodes={setSelectedCodes}
          />
        </div>
      )}
    </FormProvider>
  );
};

export default Manager;
