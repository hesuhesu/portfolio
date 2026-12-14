import { FormProvider, useForm } from 'react-hook-form';
import { Tooltip } from 'react-tooltip';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import Filter from './features/Filter';
import List from './features/List';

import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { jwtInfo } from '../../../common/state';
import { useGetVendorBalance } from '../../../hooks/거래잔액확인/useGetVendorBalance';
import { useGetVendorCommon } from '../../../hooks/기타거래처관련/useGetVendorCommon';
import {
  defaultGetVendorBalanceApiForm,
  GetVendorBalanceApiForm,
} from '../../../interfaces/거래잔액확인';
import EmptyComponent from '../../../common/components/EmptyComponent';
import { isVendor } from '../../../common/utils/role';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);
  const { data: getVendorCommon, isFetched: isVendorCommonFetched } =
    useGetVendorCommon(isVendor(jwt?.role) || !jwt ? false : true);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetVendorBalanceApiForm,
  });
  const form = useForm<GetVendorBalanceApiForm>({
    defaultValues: searchParams,
  });

  const getVendorBalance = useGetVendorBalance(searchParams);

  useEffect(() => {
    if (!jwt) return;

    if (searchParams.code !== null && searchParams.code !== '') {
      form.reset({ ...searchParams });
      return;
    }

    let code = '';

    if (searchParams.code === code) return;

    form.reset({ ...searchParams, code });
    searchParamsNavigation('balance', { ...searchParams, code }, true);
  }, [jwt, getVendorCommon]);

  const onSubmit = (data: GetVendorBalanceApiForm) => {
    searchParamsNavigation('balance', { ...data, page: 1 }, true);
  };

  return (
    <FormProvider {...form}>
      {(getVendorCommon?.length !== 0 || isVendor(jwt?.role)) &&
        (isVendor(jwt?.role) || isVendorCommonFetched) && (
          <div className='fadeIn-1'>
            <Tooltip id='table-tooltip' className='' />
            <h3 className='title web'>거래 잔액 확인</h3>
            <Filter onSubmit={onSubmit} getVendorCommon={getVendorCommon} />
            <List
              getVendorBalance={getVendorBalance}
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
