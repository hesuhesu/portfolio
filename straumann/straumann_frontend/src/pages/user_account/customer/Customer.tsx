import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetManageAuthVendor } from '../../../hooks/계정관리/useGetManageAuthVendor';
import {
  defaultGetManageAuthVendorApiForm,
  GetManageAuthVendorApiForm,
} from '../../../interfaces/계정관리';
import Filter from './features/Filter';
import List from './features/List';

const Customer = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetManageAuthVendorApiForm,
  );
  const form = useForm<GetManageAuthVendorApiForm>({
    defaultValues: defaultGetManageAuthVendorApiForm,
  });

  const { data: GetManageAuthVendor, isFetched } =
    useGetManageAuthVendor(searchParams);

  const [selectedCodes, setSelectedCodes] = useState<Set<string>>(new Set());

  const onSubmit = (data: GetManageAuthVendorApiForm) => {
    searchParamsNavigation('user/account/customer', { ...data, page: 1 }, true);
    setSelectedCodes(new Set());
  };

  return (
    <FormProvider {...form}>
      {isFetched && (
        <div className='fadeIn-1'>
          <h3 className='title web'>사용자 계정 관리</h3>
          <Filter onSubmit={onSubmit} />
          <List
            GetManageAuthVendor={GetManageAuthVendor}
            searchParams={searchParams}
            selectedCodes={selectedCodes}
            setSelectedCodes={setSelectedCodes}
          />
        </div>
      )}
    </FormProvider>
  );
};

export default Customer;
