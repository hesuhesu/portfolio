import Filter from './features/Filter';
import BillSearchTab from '../../tabs/BillSearchTab';
import List from './features/List';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom } from '../../../../common/state';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  BillListSearchParamSchema,
  BillListSearchParamType,
  defaultBillListSearchParam,
  defaultBillSpecListMap,
} from '../../interface/search';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useGetBillSpecList } from '../hooks/useGetBillSpecList';
import { useEffect } from 'react';

export default function BillSearchSpec() {
  const franchiseId = useAtomValue(franchiseIdAtom);

  // 검색 필터 파라미터
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams<BillListSearchParamType>(defaultBillListSearchParam);
  const form = useForm<BillListSearchParamType>({
    defaultValues: searchParams,
  });

  // 검색 버튼 callback
  const onSubmit: SubmitHandler<BillListSearchParamType> = (
    submitData: BillListSearchParamType,
  ) => {
    const parse = BillListSearchParamSchema.safeParse(submitData);

    if (parse.success) {
      searchParamsNavigation('mobile/bill/search/spec', {
        ...parse.data,
        pageNo: 1,
      });
    }
  };

  // 목록 데이터
  const { data: billSpecListMapApiData } = useGetBillSpecList(searchParams);
  const billSpecListMap = billSpecListMapApiData ?? defaultBillSpecListMap;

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
      <h3 className="page_title mb-20px">명세서 목록</h3>

      <Filter onSubmit={onSubmit} />

      <BillSearchTab />

      <List
        billSpecListMap={billSpecListMap}
        searchParam={searchParams}
        setSearchParam={setSearchParams}
      />
    </FormProvider>
  );
}
