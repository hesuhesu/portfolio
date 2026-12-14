import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useAtom } from 'jotai';
import { hqFranchiseIdAtom } from '../../../../common/state';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetStatCustomerTaskFranchiseChartApiForm,
  GetStatCustomerTaskFranchiseChartApiForm,
} from '../../interface/customer';
import { useGetStatCustomerTaskFranchiseChart } from '../hooks/useGetStatCustomerTaskFranchiseChart';
import Filter from './features/Filter';
import List from './features/List';

export const Tab2_2 = () => {
  const [franchiseId, setFranchiseId] = useAtom(hqFranchiseIdAtom);
  const { goToNavigation } = useGoToNavigation();
  const [sort, setSort] = useState<number>(0);

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetStatCustomerTaskFranchiseChartApiForm,
      franchiseId: franchiseId ?? null,
    });
  const { data: getStatCustomerTaskFranchiseChart } =
    useGetStatCustomerTaskFranchiseChart(searchParams);

  const form = useForm<GetStatCustomerTaskFranchiseChartApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    searchParamsNavigation(
      'statistics/customer/tab2_2',
      {
        ...searchParams,
        sort: sort,
      },
      false,
    );
    form.setValue('sort', sort);
  }, [sort]);

  const onSubmit = (data: GetStatCustomerTaskFranchiseChartApiForm) => {
    searchParamsNavigation(
      'statistics/customer/tab2_2',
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

  const handleMoveSubTab = (key: string | null) => {
    if (!key) return;

    goToNavigation(`statistics/customer/tab2_${key}`, {}, false);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">고객 통계</h3>

      <Filter onSubmit={onSubmit} />

      <Tabs
        defaultActiveKey="2"
        className="my_tabs mb-20px"
        onSelect={(key) => handleMoveTab(key)}
      >
        <Tab eventKey="1" title="등록 현황" />
        <Tab eventKey="2" title="업무 현황">
          <div className="tab-content">
            <div className="card mycard">
              <div className="card-body">
                <Tabs
                  defaultActiveKey="2"
                  className="my_subtabs mb-20px"
                  onSelect={(key) => handleMoveSubTab(key)}
                >
                  <Tab eventKey="1" title="일별"></Tab>
                  <Tab eventKey="2" title="가맹점별">
                    <List
                      data={getStatCustomerTaskFranchiseChart}
                      sort={sort}
                      setSort={setSort}
                    />
                  </Tab>
                </Tabs>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </FormProvider>
  );
};

export default Tab2_2;
