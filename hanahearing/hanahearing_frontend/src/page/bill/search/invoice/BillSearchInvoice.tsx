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
      'bill/search/invoice',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };

  // 헤더 센터 변경 시 청구서 목록 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (franchiseId == null) return;
    if (searchParams.franchiseId === franchiseId) return;
    setSearchParams((prev) => ({ ...prev, franchiseId, pageNo: 1 }));
  }, [franchiseId, searchParams.franchiseId, setSearchParams]);

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 기간/페이지 필터를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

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
