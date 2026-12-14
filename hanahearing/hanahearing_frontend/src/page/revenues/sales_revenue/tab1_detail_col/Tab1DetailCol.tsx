import { Tab, Tabs } from 'react-bootstrap';
import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import Filter from './features/Filter';
import { FormProvider, useForm } from 'react-hook-form';
import { useAtom, useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetStatTurnoverMerged } from '../hooks/useGetStatTurnoverMerged';
import List from './features/List';
import {
  defaultGetStatTurnoverMergedApiForm,
  GetStatTurnoverMergedApiForm,
} from '../../../statistics/interface/sales_revenue';
import { getRevenueOverviewTitle } from '../../../../common/utils/revenueLabel';

const Tab1Detail = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetStatTurnoverMergedApiForm,
      franchiseId: franchiseId ?? null,
    });
  const { data: getStatTurnoverMerged } =
    useGetStatTurnoverMerged(searchParams);

  const form = useForm<GetStatTurnoverMergedApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    if (!franchiseId) return;
    searchParamsNavigation(
      'revenues/sales_revenue/tab1/detail/col',
      {
        ...searchParams,
        franchiseId,
      },
      false,
    );
  }, [franchiseId]);

  const onSubmit = (data: GetStatTurnoverMergedApiForm) => {
    searchParamsNavigation(
      'revenues/sales_revenue/tab1/detail/col',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };

  const handleMoveTab = (key: string | null) => {
    if (!key) return;

    if (key === '2') {
      goToNavigation(`revenues/sales_revenue/tab${key}_1`, {}, false);
      return;
    }
    goToNavigation(`revenues/sales_revenue/tab${key}`, {}, false);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">
        {getRevenueOverviewTitle(jwt?.role)}
      </h3>
      <Filter onSubmit={onSubmit} />
      <List
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        data={getStatTurnoverMerged}
      />
    </FormProvider>
  );
};

export default Tab1Detail;
