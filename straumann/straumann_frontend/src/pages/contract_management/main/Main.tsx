import { useAtomValue } from 'jotai';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { jwtInfo } from '../../../common/state';
import { useGetContract } from '../../../hooks/계약/useGetContract';
import { useGetContractTotal } from '../../../hooks/계약/useGetContractTotal';
import { useGetVendorCommon } from '../../../hooks/기타거래처관련/useGetVendorCommon';
import {
  defaultGetContractApiForm,
  GetContractApiForm,
} from '../../../interfaces/계약';
import Filter from './features/Filter';
import List from './features/List';
import { useEffect } from 'react';
import EmptyComponent from '../../../common/components/EmptyComponent';
import { isVendor } from '../../../common/utils/role';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);
  const { data: getVendorCommon, isFetched: isVendorCommonFetched } =
    useGetVendorCommon(isVendor(jwt?.role) || !jwt ? false : true);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetContractApiForm,
  });

  const form = useForm<GetContractApiForm>({
    defaultValues: searchParams,
  });

  const getContract = useGetContract(searchParams);
  const { data: getContractTotal } = useGetContractTotal({
    code: searchParams.code ?? '',
  });

  useEffect(() => {
    if (!jwt) return;

    if (searchParams.code !== null && searchParams.code !== '') {
      form.reset({ ...searchParams });
      return;
    }

    let code = '';

    if (searchParams.code === code) return;

    form.reset({ ...searchParams, code });
    searchParamsNavigation(
      'contract/management',
      { ...searchParams, code },
      true,
    );
  }, [jwt, getVendorCommon]);

  const onSubmit = (data: GetContractApiForm) => {
    searchParamsNavigation('contract/management', { ...data, page: 1 }, true);
  };

  return (
    <FormProvider {...form}>
      {(getVendorCommon?.length !== 0 || isVendor(jwt?.role)) &&
        isVendorCommonFetched && (
          <div className='fadeIn-1'>
            <h3 className='title web'>계약 관리</h3>
            <Filter onSubmit={onSubmit} getVendorCommon={getVendorCommon} />
            <List
              getContract={getContract}
              getContractTotal={getContractTotal}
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
