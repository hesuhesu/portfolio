import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { franchiseIdAtom } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useGetStatTurnoverDual } from '../hooks/useGetStatTurnoverDual';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import Filter from './features/Filter';
import List from './features/List';
import {
  defaultGetStatTurnoverDualApiForm,
  GetStatTurnoverDualApiForm,
} from '../../../statistics/interface/sales_revenue';

const Tab1DetailRow = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [firstPage, setFirstPage] = useState<number>(1);
  const [secondPage, setSecondPage] = useState<number>(1);
  const { goToNavigation } = useGoToNavigation();

  const {
    searchParams: searchParams,
    setSearchParams: setSearchParams,
    searchParamsNavigation: searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetStatTurnoverDualApiForm,
    franchiseId: franchiseId ?? null,
  });
  const { data: getStatTurnoverDual } = useGetStatTurnoverDual(searchParams);

  const form = useForm<GetStatTurnoverDualApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    if (!franchiseId) return;
    searchParamsNavigation(
      'revenues/sales_revenue/tab1/detail/row',
      {
        ...searchParams,
        franchiseId,
      },
      false,
    );
  }, [franchiseId]);

  useEffect(() => {
    searchParamsNavigation(
      'revenues/sales_revenue/tab1/detail/row',
      {
        ...searchParams,
        pageNoPurchase: secondPage,
        pageNoSale: firstPage,
      },
      false,
    );
  }, [firstPage, secondPage]);

  const onSubmit = (data: GetStatTurnoverDualApiForm) => {
    searchParamsNavigation(
      'revenues/sales_revenue/tab1/detail/row',
      {
        ...data,
        pageNoPurchase: 1,
        pageNoSale: 1,
      },
      false,
    );
    setFirstPage(1);
    setSecondPage(1);
  };

  return (
    <>
      <FormProvider {...form}>
        <h3 className="page_title mb-20px">매출입 현황</h3>
        <Filter onSubmit={onSubmit} />
        <List
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          data={getStatTurnoverDual}
          firstPage={firstPage}
          setFirstPage={setFirstPage}
          secondPage={secondPage}
          setSecondPage={setSecondPage}
        />
      </FormProvider>
    </>
  );
};

export default Tab1DetailRow;
