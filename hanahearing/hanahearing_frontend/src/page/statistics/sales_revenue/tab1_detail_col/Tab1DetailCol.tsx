import { Tab, Tabs } from 'react-bootstrap';
import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import Filter from './features/Filter';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import {
  defaultGetStatTurnoverMergedApiForm,
  GetStatTurnoverMergedApiForm,
} from '../../interface/sales_revenue';
import { useGetStatTurnoverMerged } from '../hooks/useGetStatTurnoverMerged';
import List from './features/List';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

const Tab1Detail = () => {
  const { goToNavigation } = useGoToNavigation();
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetStatTurnoverMergedApiForm,
    franchiseId: null,
  });
  const { data: getStatTurnoverMerged } =
    useGetStatTurnoverMerged(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetStatTurnoverMergedApiForm>({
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

  const onSubmit = (data: GetStatTurnoverMergedApiForm) => {
    searchParamsNavigation(
      'statistics/sales_revenue/tab1/detail/col',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, pageNo: 1 }) as typeof prev);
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
            data={getStatTurnoverMerged}
          />
        </Tab>
        <Tab eventKey="2" title="상품 마진율" />
        <Tab eventKey="3" title="가맹점 별 손익 " />
      </Tabs>
    </FormProvider>
  );
};

export default Tab1Detail;
