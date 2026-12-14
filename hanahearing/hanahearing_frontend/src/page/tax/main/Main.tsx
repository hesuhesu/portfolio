import Filter from './features/Filter';
import List from './features/List';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultTaxSearchMap,
  defaultTaxSearchSearchParam,
  TaxSearchSearchParamSchema,
  TaxSearchSearchParamType,
} from '../interface';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import useGetTaxInvoiceSales from './hooks/useGetTaxInvoiceSales';
import React, { useEffect } from 'react';
import { useModal } from '../../../common/hooks/useModal';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

export default function Main() {
  const { handleModal } = useModal();
  const { data: getFranchise } = useGetFranchise();

  // 검색 필터 파라미터 (franchiseId URL 없을 때 atom/이전 선택 유지)
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams<TaxSearchSearchParamType>(
    defaultTaxSearchSearchParam,
    [],
    undefined,
  );
  const form = useForm<TaxSearchSearchParamType>({
    defaultValues: searchParams,
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) =>
      form.setValue('franchiseId', v === null || v === -1 ? '-1' : String(v)),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  // 검색 버튼 callback
  const onSubmit: SubmitHandler<TaxSearchSearchParamType> = (
    submitData: TaxSearchSearchParamType,
  ) => {
    const parse = TaxSearchSearchParamSchema.safeParse(submitData);

    if (parse.success) {
      const nextParams = { ...parse.data, pageNo: '1' };

      searchParamsNavigation('tax', nextParams);
      setSearchParams((prev) => ({ ...prev, ...nextParams }));
    }
  };

  // 목록 데이터
  const { data: taxInvoiceSalesApiData } = useGetTaxInvoiceSales(searchParams);
  const taxInvoiceSales = taxInvoiceSalesApiData ?? defaultTaxSearchMap;

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 필터 폼(센터명/발급기간/페이지) 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">세금계산서 발급조회</h3>

      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />

      <List
        taxInvoiceSales={taxInvoiceSales}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
}
