import { Tab, Tabs } from 'react-bootstrap';
import { useEffect } from 'react';
import Filter from './features/Filter';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import List from './features/List';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetStatMarginManufacturer } from '../hooks/useGetStatMarginManufacturer';
import {
  defaultGetStatMarginManufacturerApiForm,
  GetStatMarginManufacturerApiForm,
} from '../../interface/sales_revenue';
import { useGetProductListManufacturer } from '../../../product/management/list/hooks/useGetProductListManufacturer';

const Tab2_1 = () => {
  const { goToNavigation } = useGoToNavigation();

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultGetStatMarginManufacturerApiForm);
  const { data: getStatMarginManufacturer } =
    useGetStatMarginManufacturer(searchParams);
  const { manufacturerList: getProductManufacturerProductCategoryId } =
    useGetProductListManufacturer();

  const form = useForm<GetStatMarginManufacturerApiForm>({
    defaultValues: searchParams,
  });

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 제조사/기간/페이지를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    if (!getProductManufacturerProductCategoryId) return;

    const currentManufacturerId = form.getValues('manufacturerId');
    if (searchParams?.manufacturerId === null) {
      const firstId =
        getProductManufacturerProductCategoryId?.[0]?.manufacturerId ?? null;
      if (
        currentManufacturerId === null ||
        currentManufacturerId === undefined ||
        String(currentManufacturerId) === ''
      ) {
        setSearchParams((prev) => ({ ...prev, manufacturerId: firstId }));
        form.setValue('manufacturerId', firstId);
      } else {
        setSearchParams((prev) => ({
          ...prev,
          manufacturerId: currentManufacturerId,
        }));
      }
    } else {
      form.setValue('manufacturerId', searchParams?.manufacturerId ?? null);
    }
  }, [
    form,
    getProductManufacturerProductCategoryId,
    searchParams?.manufacturerId,
    setSearchParams,
  ]);

  const onSubmit = (data: GetStatMarginManufacturerApiForm) => {
    searchParamsNavigation(
      'statistics/sales_revenue/tab2_1',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, pageNo: 1 }));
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
      <Filter
        onSubmit={onSubmit}
        getProductManufacturerProductCategoryId={
          getProductManufacturerProductCategoryId
        }
      />
      <Tabs
        defaultActiveKey="2"
        className="my_tabs mb-20px"
        onSelect={handleMoveTab}
      >
        <Tab eventKey="1" title="가맹점 매출입 현황" />
        <Tab eventKey="2" title="상품 마진율">
          <List
            data={getStatMarginManufacturer}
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

export default Tab2_1;
