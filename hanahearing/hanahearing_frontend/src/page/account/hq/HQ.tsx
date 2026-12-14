import React, { useEffect } from 'react';
import Filter from './features/Filter';
import AccountRequestList from './features/AccountRequestList';
import { useGetUserPendingHq } from './hooks/useGetUserPendingHq';
import {
  defaultGetUserPendingHqApiForm,
  GetUserPendingHqApiForm,
} from '../interface/hq';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { FormProvider, useForm } from 'react-hook-form';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

const HQ: React.FC = () => {
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams(defaultGetUserPendingHqApiForm);

  const { data: getUserPendingHq } = useGetUserPendingHq(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetUserPendingHqApiForm>({
    defaultValues: searchParams,
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  // 뒤로가기·앞으로가기로 URL(훅의 searchParams)이 바뀌면 센터명 등 필터와 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetUserPendingHqApiForm) => {
    searchParamsNavigation(
      'account/hq',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, pageNo: 1 }));
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">계정수락</h3>
      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
      <AccountRequestList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        getUserPendingHq={getUserPendingHq}
      />
    </FormProvider>
  );
};

export default HQ;
