import { Tab, Tabs } from 'react-bootstrap';
import { useEffect, useState } from 'react';
// 정렬은 List에서 searchParams.sortBy/sortDir → 서버 전체 정렬
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import Filter from './features/Filter';
import { useGetStatProfit } from '../hooks/useStatProfit';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetStatProfitApiForm,
  GetStatProfitApiForm,
} from '../../interface/sales_revenue';
import { FormProvider, useForm } from 'react-hook-form';
import List from './features/List';

const Tab3 = () => {
  const { goToNavigation } = useGoToNavigation();
  const [tab, setTab] = useState<string>('1');

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetStatProfitApiForm,
    });
  const { data: getStatProfit } = useGetStatProfit(searchParams);

  const form = useForm<GetStatProfitApiForm>({
    defaultValues: searchParams,
  });

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 기간/페이지를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetStatProfitApiForm) => {
    searchParamsNavigation(
      'statistics/sales_revenue/tab3',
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
      goToNavigation(`statistics/sales_revenue/tab${key}_1`, {}, false);
      return;
    }
    goToNavigation(`statistics/sales_revenue/tab${key}`, {}, false);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">매출입 통계</h3>
      <Filter onSubmit={onSubmit} />
      <Tabs
        defaultActiveKey="3"
        className="my_tabs mb-20px"
        onSelect={handleMoveTab}
      >
        <Tab eventKey="1" title="가맹점 매출입 현황" />
        <Tab eventKey="2" title="상품 마진율" />
        <Tab eventKey="3" title="가맹점 별 손익 ">
          <div className="tab-content">
            <div className="card mycard">
              <div className="card-body">
                <Tabs
                  defaultActiveKey="1"
                  className="my_subtabs mb-20px"
                  onSelect={(key) => {
                    if (key !== null) setTab(key);
                  }}
                >
                  <Tab eventKey="1" title="본부 - 가맹점"></Tab>
                  <Tab eventKey="2" title="가맹점 - 고객"></Tab>
                </Tabs>
                <List
                  data={getStatProfit}
                  tab={tab}
                  pageNo={searchParams.pageNo}
                  limit={searchParams.limit}
                  searchParams={searchParams}
                  setSearchParams={setSearchParams}
                />
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </FormProvider>
  );
};

export default Tab3;
