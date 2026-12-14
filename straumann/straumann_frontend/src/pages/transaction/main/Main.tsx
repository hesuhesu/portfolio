import { FormProvider, useForm } from 'react-hook-form';
import Filter from './features/Filter';
import List from './features/List';

import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { jwtInfo } from '../../../common/state';
import { useGetVendorTransaction } from '../../../hooks/거래관련/useGetVendorTransaction';
import { useGetVendorCommon } from '../../../hooks/기타거래처관련/useGetVendorCommon';
import {
  defaultGetVendorTransactionApiForm,
  GetVendorTransactionApiForm,
} from '../../../interfaces/거래관련';
import EmptyComponent from '../../../common/components/EmptyComponent';
import { isVendor } from '../../../common/utils/role';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);
  const { data: getVendorCommon, isFetched: isVendorCommonFetched } =
    useGetVendorCommon(isVendor(jwt?.role) || !jwt ? false : true);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetVendorTransactionApiForm,
  });
  const form = useForm<GetVendorTransactionApiForm>({
    defaultValues: searchParams,
  });

  const getVendorTransaction = useGetVendorTransaction(searchParams);

  useEffect(() => {
    if (!jwt) return;

    if (searchParams.code !== null && searchParams.code !== '') {
      form.reset({ ...searchParams });
      return;
    }

    let code = '';

    if (searchParams.code === code) return;

    form.reset({ ...searchParams, code });
    searchParamsNavigation('transaction', { ...searchParams, code }, true);
  }, [jwt, getVendorCommon]);

  const onSubmit = (data: GetVendorTransactionApiForm) => {
    searchParamsNavigation('transaction', { ...data, page: 1 }, true);
  };

  return (
    <FormProvider {...form}>
      {(getVendorCommon?.length !== 0 || isVendor(jwt?.role)) &&
        (isVendor(jwt?.role) || isVendorCommonFetched) && (
          <div className='fadeIn-1'>
            <h3 className='title'>거래 내역 조회</h3>
            <Filter onSubmit={onSubmit} getVendorCommon={getVendorCommon} />
            <List
              getVendorTransaction={getVendorTransaction}
              searchParams={searchParams}
            />
          </div>
        )}
      {!isVendor(jwt?.role) && getVendorCommon?.length === 0 && (
        <EmptyComponent />
      )}
    </FormProvider>
  );
};

export default Main;
