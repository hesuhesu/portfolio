import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import Filter from './features/Filter';
import List from './features/List';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetStatCustomerRegisterChartApiForm,
  GetStatCustomerRegisterChartApiForm,
} from '../../interface/customer';
import { useGetStatCustomerRegisterChart } from '../hooks/useGetStatCustomerRegisterChart';
import { FormProvider, useForm } from 'react-hook-form';

export const Tab1 = () => {
  const { goToNavigation } = useGoToNavigation();
  const [sort, setSort] = useState<number>(0);

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetStatCustomerRegisterChartApiForm,
    });
  const { data: getStatCustomerRegisterChart } =
    useGetStatCustomerRegisterChart(searchParams);

  const form = useForm<GetStatCustomerRegisterChartApiForm>({
    defaultValues: searchParams,
  });

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 기간/페이지 필터를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    searchParamsNavigation(
      'statistics/customer/tab1',
      {
        ...searchParams,
        sort: sort,
      },
      false,
    );
  }, [sort]);

  const onSubmit = (data: GetStatCustomerRegisterChartApiForm) => {
    searchParamsNavigation(
      'statistics/customer/tab1',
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
      goToNavigation(`statistics/customer/tab${key}_1`, {}, false);
      return;
    }
    goToNavigation(`statistics/customer/tab${key}`, {}, false);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">고객 통계</h3>
      <Filter onSubmit={onSubmit} />
      <Tabs
        defaultActiveKey="1"
        className="my_tabs mb-20px"
        onSelect={(key) => handleMoveTab(key)}
      >
        <Tab eventKey="1" title="등록 현황">
          <List
            sort={sort}
            setSort={setSort}
            data={getStatCustomerRegisterChart}
          />
        </Tab>
        <Tab eventKey="2" title="업무 현황" />
      </Tabs>
    </FormProvider>
  );
};

export default Tab1;
