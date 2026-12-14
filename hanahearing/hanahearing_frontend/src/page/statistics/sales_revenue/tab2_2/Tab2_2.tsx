import { Tab, Tabs } from 'react-bootstrap';
import { useEffect, useRef } from 'react';
import Filter from './features/Filter';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import List from './features/List';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetStatMarginFranchiseApiForm,
  GetStatMarginFranchiseApiForm,
} from '../../interface/sales_revenue';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import { useGetStatMarginFranchise } from '../hooks/useGetStatMarginFranchise';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

const Tab2_2 = () => {
  const { goToNavigation } = useGoToNavigation();
  const isFirstMountRef = useRef(true);

  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams(
    {
      ...defaultGetStatMarginFranchiseApiForm,
      franchiseId: null,
    } as GetStatMarginFranchiseApiForm,
    [],
    undefined,
  );
  const { data: getStatMarginFranchise } =
    useGetStatMarginFranchise(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetStatMarginFranchiseApiForm>({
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
    const keepFranchiseId = form.getValues('franchiseId');
    form.reset({
      ...searchParams,
      franchiseId:
        keepFranchiseId !== undefined && keepFranchiseId !== null
          ? keepFranchiseId
          : searchParams.franchiseId,
    });
  }, [searchParams]);

  // isFirstMountRef: 첫 마운트 시 불필요한 navigation 방지용
  useEffect(() => {
    isFirstMountRef.current = false;
  }, []);

  const onSubmit = (data: GetStatMarginFranchiseApiForm) => {
    searchParamsNavigation(
      'statistics/sales_revenue/tab2_2',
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
        defaultActiveKey="2"
        className="my_tabs mb-20px"
        onSelect={handleMoveTab}
      >
        <Tab eventKey="1" title="가맹점 매출입 현황" />
        <Tab eventKey="2" title="상품 마진율">
          <List
            data={getStatMarginFranchise}
            pageNo={searchParams?.pageNo}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
          />
        </Tab>
        <Tab eventKey="3" title="가맹점 별 손익 " />
      </Tabs>
    </FormProvider>
  );
};

export default Tab2_2;
