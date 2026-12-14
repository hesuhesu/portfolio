import { Tab, Tabs } from 'react-bootstrap';
import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import Filter from './features/Filter';
import List from './features/List';
import { FormProvider, useForm } from 'react-hook-form';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetStatTurnover } from '../hooks/useGetStatTurnover';
import {
  defaultGetStatTurnoverApiForm,
  GetStatTurnoverApiForm,
} from '../../../statistics/interface/sales_revenue';
import { getRevenueOverviewTitle } from '../../../../common/utils/revenueLabel';

const Tab1 = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetStatTurnoverApiForm,
      franchiseId: franchiseId ?? null,
    });
  const { data: getStatTurnover } = useGetStatTurnover(searchParams);

  const form = useForm<GetStatTurnoverApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 헤더 센터 변경 시 매출입 통계(Tab1) 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (franchiseId == null) return;
    if (searchParams.franchiseId === franchiseId) return;
    setSearchParams((prev) => ({
      ...prev,
      franchiseId,
      pageNo: 1,
    }));
  }, [franchiseId, searchParams.franchiseId, setSearchParams]);

  const onSubmit = (data: GetStatTurnoverApiForm) => {
    searchParamsNavigation(
      'revenues/sales_revenue/tab1',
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
        data={getStatTurnover}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Tab1;
