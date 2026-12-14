import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import Filter from './features/Filter';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import {
  defaultGetStatCustomerTaskDailyChartApiForm,
  GetStatCustomerTaskDailyChartApiForm,
} from '../../interface/customer';
import { useGetStatCustomerTaskDailyChart } from '../hooks/useGetStatCustomerTaskDailyChart';
import List from './features/List';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

export const Tab2_1 = () => {
  const { goToNavigation } = useGoToNavigation();
  const [sort, setSort] = useState<number>(0);

  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams(
    {
      ...defaultGetStatCustomerTaskDailyChartApiForm,
      franchiseId: null,
    },
    [],
    undefined,
  );
  const { data: getStatCustomerTaskDailyChart } =
    useGetStatCustomerTaskDailyChart(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetStatCustomerTaskDailyChartApiForm>({
    defaultValues: searchParams,
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
    pathsWhereHqTreatedAsAll: ['statistics/customer/tab2_1'],
  });

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 가맹점/기간/페이지 필터를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    searchParamsNavigation(
      'statistics/customer/tab2_1',
      {
        ...searchParams,
        sort: sort,
      },
      false,
    );
    form.setValue('sort', sort);
  }, [sort]);

  const onSubmit = (data: GetStatCustomerTaskDailyChartApiForm) => {
    searchParamsNavigation(
      'statistics/customer/tab2_1',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, pageNo: 1 }) as typeof prev);
    // setFranchiseId(data?.franchiseId);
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

      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />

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
                  defaultActiveKey="1"
                  className="my_subtabs mb-20px"
                  onSelect={(key) => handleMoveSubTab(key)}
                >
                  <Tab eventKey="1" title="일별">
                    <List
                      data={getStatCustomerTaskDailyChart}
                      sort={sort}
                      setSort={setSort}
                    />
                  </Tab>
                  <Tab eventKey="2" title="가맹점별" />
                </Tabs>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </FormProvider>
  );
};

export default Tab2_1;
