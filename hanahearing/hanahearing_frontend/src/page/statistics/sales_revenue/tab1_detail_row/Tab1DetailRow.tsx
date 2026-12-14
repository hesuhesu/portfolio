import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  defaultGetStatTurnoverDualApiForm,
  GetStatTurnoverDualApiForm,
} from '../../interface/sales_revenue';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import { useGetStatTurnoverDual } from '../hooks/useGetStatTurnoverDual';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import Filter from './features/Filter';
import List from './features/List';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

const Tab1DetailRow = () => {
  const [firstPage, setFirstPage] = useState<number>(1);
  const [secondPage, setSecondPage] = useState<number>(1);
  const { goToNavigation } = useGoToNavigation();

  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetStatTurnoverDualApiForm,
    franchiseId: null,
  });
  const { data: getStatTurnoverDual } = useGetStatTurnoverDual(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetStatTurnoverDualApiForm>({
    defaultValues: searchParams,
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams]);

  useEffect(() => {
    searchParamsNavigation(
      'statistics/sales_revenue/tab1/detail/row',
      {
        ...searchParams,
        pageNoPurchase: secondPage,
        pageNoSale: firstPage,
      },
      false,
    );
    setSearchParams({
      ...searchParams,
      pageNoPurchase: secondPage,
      pageNoSale: firstPage,
    });
    form.setValue('pageNoPurchase', secondPage);
    form.setValue('pageNoSale', firstPage);
  }, [firstPage, secondPage]);

  const onSubmit = (data: GetStatTurnoverDualApiForm) => {
    searchParamsNavigation(
      'statistics/sales_revenue/tab1/detail/row',
      {
        ...data,
        pageNoPurchase: 1,
        pageNoSale: 1,
      },
      false,
    );
    setSearchParams(
      (prev) =>
        ({ ...prev, ...data, pageNoPurchase: 1, pageNoSale: 1 }) as typeof prev,
    );
    setFirstPage(1);
    setSecondPage(1);
  };

  const handleMoveTab = (key: string | null) => {
    if (!key) return;

    if (key === '2') {
      goToNavigation(`statistics/sales_revenue/tab${key}_1`, {}, false);
      return;
    }
    goToNavigation(`statistics/sales_revenue/tab${key}`, {}, false);
  };

  return (
    <>
      <FormProvider {...form}>
        <h3 className="page_title mb-20px">매출입 통계</h3>
        <Filter onSubmit={onSubmit} getFranchise={getFranchise} />

        <Tabs
          defaultActiveKey="1"
          className="my_tabs mb-20px"
          onSelect={handleMoveTab}
        >
          <Tab eventKey="1" title="가맹점 매출입 현황">
            <List
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              data={getStatTurnoverDual}
              firstPage={firstPage}
              setFirstPage={setFirstPage}
              secondPage={secondPage}
              setSecondPage={setSecondPage}
            />
          </Tab>
          <Tab eventKey="2" title="상품 마진율" />
          <Tab eventKey="3" title="가맹점 별 손익 " />
        </Tabs>
      </FormProvider>
    </>
  );
};

export default Tab1DetailRow;
