import React, { useEffect } from 'react';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetUserPendingFranchiseApiForm,
  GetUserPendingFranchiseApiForm,
} from '../interface/franchise';
import AccountRequestList from './features/AccountRequestList';
import Filter from './features/Filter';
import { useGetUserPendingFranchise } from './hooks/useGetUserPendingFranchise';
import { franchiseIdAtom } from '../../../common/state';
import { useAtom } from 'jotai';
import { FormProvider, useForm } from 'react-hook-form';

const Franchise: React.FC = () => {
  const [selectfranchiseId, setSelectfranchiseId] = useAtom(franchiseIdAtom);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetUserPendingFranchiseApiForm,
    });
  const form = useForm<GetUserPendingFranchiseApiForm>({
    defaultValues: searchParams,
  });
  const { data: getUserPendingFranchise } =
    useGetUserPendingFranchise(searchParams);

  // 뒤로가기·직접 진입으로 URL(훅의 searchParams)이 바뀌면 RHF와 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 히스토리로 복원한 센터가 atom과 맞게
  useEffect(() => {
    if (searchParams.franchiseId != null) {
      const normalizedFranchiseId = Number(searchParams.franchiseId);
      if (!Number.isNaN(normalizedFranchiseId)) {
        setSelectfranchiseId(normalizedFranchiseId);
      }
    }
  }, [searchParams.franchiseId, setSelectfranchiseId]);

  // 헤더 센터 변경 시 계정수락 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (selectfranchiseId == null) return;
    const normalizedUrlFranchiseId =
      searchParams.franchiseId == null
        ? null
        : Number(searchParams.franchiseId);
    if (
      normalizedUrlFranchiseId != null &&
      !Number.isNaN(normalizedUrlFranchiseId) &&
      normalizedUrlFranchiseId === selectfranchiseId
    ) {
      return;
    }
    setSearchParams((prev) => ({
      ...prev,
      franchiseId: selectfranchiseId,
      pageNo: 1,
    }));
  }, [selectfranchiseId, searchParams.franchiseId, setSearchParams]);

  const onSubmit = (data: GetUserPendingFranchiseApiForm) => {
    setSelectfranchiseId(data.franchiseId);
    searchParamsNavigation(
      'account/franchise',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">계정수락</h3>
      <Filter onSubmit={onSubmit} />
      <AccountRequestList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        getUserPendingFranchise={getUserPendingFranchise}
      />
    </FormProvider>
  );
};

export default Franchise;
