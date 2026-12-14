import { useAtomValue } from 'jotai/index';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { franchiseIdAtom } from '../../../../common/state';
import {
  defaultGetHqInvoiceStatementApiForm,
  GetHqInvoiceStatementApiForm,
} from '../../interface/search';
import BillSearchTab from '../../tabs/BillSearchTab';
import Filter from './features/Filter';
import List from './features/List';
import { useGetHqInvoiceStatement } from '../hooks/useGetHqInvoiceStatement';

const BillSearchInvoice = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);

  // 검색 필터 파라미터
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetHqInvoiceStatementApiForm>({
      ...defaultGetHqInvoiceStatementApiForm,
      franchiseId: franchiseId,
    });

  const { data: getHqInvoiceStatement } =
    useGetHqInvoiceStatement(searchParams);

  const form = useForm<GetHqInvoiceStatementApiForm>({
    defaultValues: searchParams,
  });

  // 검색 버튼 callback
  const onSubmit = (data: GetHqInvoiceStatementApiForm) => {
    searchParamsNavigation(
      'mobile/bill/search/invoice',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };

  // 검색 필터 파라미터에 franchiseId 세팅
  useEffect(() => {
    if (franchiseId) {
      setSearchParams({ ...searchParams, franchiseId: franchiseId });
      form.setValue('franchiseId', franchiseId);
    }
  }, [franchiseId]);

  useEffect(() => {
    form.setValue('pageNo', searchParams.pageNo);
  }, [searchParams.pageNo]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">청구서 목록</h3>

      <Filter onSubmit={onSubmit} />
      <BillSearchTab />
      <List
        data={getHqInvoiceStatement}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default BillSearchInvoice;
