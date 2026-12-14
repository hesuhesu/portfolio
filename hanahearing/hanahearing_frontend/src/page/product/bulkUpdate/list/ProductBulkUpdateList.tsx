import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultProductBulkUpdateListMap,
  defaultProductBulkUpdateListSearchParam,
  ProductBulkUpdateListSearchParamType,
} from '../interface/list';
import Filter from './features/Filter';
import List from './features/List';
import { useGetProductBulkUpdateList } from './hooks/useGetProductBulkUpdateList';

/** 상품 일괄적용 목록 (본부 전용) — 필터·페이지네이션은 querystring */
export default function ProductBulkUpdateList() {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams<ProductBulkUpdateListSearchParamType>(
      defaultProductBulkUpdateListSearchParam,
      [],
      true, // limit을 URL에 포함
    );

  const form = useForm<ProductBulkUpdateListSearchParamType>({
    defaultValues: searchParams,
  });

  const { data: listMapApiData } = useGetProductBulkUpdateList(searchParams);
  const listMap = listMapApiData ?? defaultProductBulkUpdateListMap;

  // URL 쿼리 변경 시 폼 동기화 (뒤로가기 복원)
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    form.setValue('pageNo', searchParams.pageNo);
  }, [searchParams.pageNo, form]);

  // limit(줄 수) 변경 시에만 1페이지로 — 상품관리 size 패턴과 동일
  const prevLimitRef = useRef<number | null>(null);
  useEffect(() => {
    const currentLimit = Number(form.watch('limit'));
    if (!Number.isFinite(currentLimit)) return;

    if (prevLimitRef.current === null) {
      prevLimitRef.current = currentLimit;
      return;
    }

    if (prevLimitRef.current !== currentLimit) {
      prevLimitRef.current = currentLimit;
      setSearchParams((prev) => ({
        ...prev,
        limit: currentLimit,
        pageNo: 1,
      }));
    }
  }, [form, setSearchParams, form.watch('limit')]);

  const onSubmit: SubmitHandler<ProductBulkUpdateListSearchParamType> = (
    submitData,
  ) => {
    const next = {
      ...submitData,
      limit: Number(form.getValues('limit')) || 10,
      pageNo: 1,
    };
    searchParamsNavigation('product/bulk-update', next);
    setSearchParams((prev) => ({ ...prev, ...next }));
  };

  return (
    <>
      <h3 className="page_title mb-20px">일괄적용</h3>
      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} />
        <List
          listMap={listMap}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />
      </FormProvider>
    </>
  );
}
