import ListModify from './features/ListModify';
import List from './features/List';
import { useEffect, useState } from 'react';
import { usePostFittingOrderManagementSearch } from '../hooks/usePostFittingOrderManagementSearch';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultFittingOrderManagementSearchFilterForm,
  FittingOrderManagementSearchFilterForm,
} from '../interface/management';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';
import Filter from './features/Filter';
import { useModal } from '../../../common/hooks/useModal';
import TabContainer from './features/TabContainer';
import { FormProvider, useForm } from 'react-hook-form';

const BillInsurance = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [listMode, setListMode] = useState<number>(1);

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams<FittingOrderManagementSearchFilterForm>({
      ...defaultFittingOrderManagementSearchFilterForm,
      franchiseId: franchiseId?.toString() ?? '',
    });
  const { data } = usePostFittingOrderManagementSearch(searchParams);

  const form = useForm<FittingOrderManagementSearchFilterForm>({
    defaultValues: searchParams,
  });

  const onSubmit = (data: FittingOrderManagementSearchFilterForm) => {
    searchParamsNavigation(
      'bill/insurance',
      {
        ...data,
        page: 1,
      },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, page: 1 }));
  };

  // URL(뒤로가기·쿼리 복원)과 searchParams가 바뀌면 필터 폼을 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [
    searchParams.franchiseId,
    searchParams.status,
    searchParams.startDt,
    searchParams.endDt,
    searchParams.page,
    searchParams.size,
  ]);

  useEffect(() => {
    if (franchiseId) {
      setSearchParams((prev) => ({
        ...prev,
        franchiseId: String(franchiseId),
      }));
      form.setValue('franchiseId', String(franchiseId));
    }
  }, [franchiseId]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">건강보험 급여관리</h3>
      <Filter onSubmit={onSubmit} />
      <TabContainer
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        listMode={listMode}
      />
      {listMode === 1 ? (
        <List
          data={data}
          setListMode={setListMode}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />
      ) : (
        <ListModify data={data} setListMode={setListMode} />
      )}
    </FormProvider>
  );
};

export default BillInsurance;
