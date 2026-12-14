import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { jwtInfo } from '../../../common/state';
import { useGetVendorCommon } from '../../../hooks/기타거래처관련/useGetVendorCommon';
import { useGetTax } from '../../../hooks/세금계산서/useGetTax';
import {
  defaultGetTaxApiForm,
  GetTaxApiForm,
} from '../../../interfaces/세금계산서';
import Filter from './features/Filter';
import List from './features/List';
import EmptyComponent from '../../../common/components/EmptyComponent';
import { isVendor } from '../../../common/utils/role';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);
  const { data: getVendorCommon, isFetched: isVendorCommonFetched } =
    useGetVendorCommon(isVendor(jwt?.role) || !jwt ? false : true);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetTaxApiForm,
  });

  const form = useForm<GetTaxApiForm>({ defaultValues: searchParams });

  const getTax = useGetTax(searchParams);

  useEffect(() => {
    if (!jwt) return;

    if (searchParams.code !== null && searchParams.code !== '') {
      form.reset({ ...searchParams });
      return;
    }

    let code = '';

    if (searchParams.code === code) return;

    form.reset({ ...searchParams, code });
    searchParamsNavigation('tax', { ...searchParams, code }, true);
  }, [jwt, getVendorCommon]);

  const onSubmit = (data: GetTaxApiForm) => {
    searchParamsNavigation('tax', { ...data, page: 1 }, true);
  };

  return (
    <FormProvider {...form}>
      {(getVendorCommon?.length !== 0 || isVendor(jwt?.role)) &&
        (isVendor(jwt?.role) || isVendorCommonFetched) && (
          <div className='fadeIn-1'>
            <h3 className='title web'>세금계산서 내역 조회</h3>
            <Filter onSubmit={onSubmit} getVendorCommon={getVendorCommon} />
            <List getTax={getTax} searchParams={searchParams} />
          </div>
        )}
      {!isVendor(jwt?.role) && getVendorCommon?.length === 0 && (
        <EmptyComponent />
      )}
    </FormProvider>
  );
};

export default Main;
