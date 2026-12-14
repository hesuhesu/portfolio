import Filter from './features/Filter';
import List from './features/List';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultSaleListMap,
  defaultSaleListSearchParam,
  SaleListSearchParamType,
} from '../interface';
import {
  FormProvider,
  SubmitHandler,
  useForm,
  useWatch,
} from 'react-hook-form';
import useGetSaleList from './hooks/useGetSaleList';
import useGetSaleStatusPrice from './hooks/useGetSaleStatusPrice';
import { useEffect, useRef } from 'react';
import dayjs from 'dayjs';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';
import { franchiseIdAtom } from '../../../common/state';
import { useAtomValue } from 'jotai';
import StatusPriceSummary from './features/StatusPriceSummary';

export default function SalesList() {
  const headerFranchiseId = useAtomValue(franchiseIdAtom);
  const { data: getFranchise } = useGetFranchise();

  // 목록 검색 파라미터
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams<SaleListSearchParamType>(
    defaultSaleListSearchParam,
    [],
    undefined,
  );
  const form = useForm<SaleListSearchParamType>({
    defaultValues: searchParams,
  });
  const formFranchiseId = useWatch({
    control: form.control,
    name: 'franchiseId',
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) =>
      form.setValue('franchiseId', v === null || v === -1 ? null : String(v)),
    formFranchiseId,
    getFranchise: getFranchise ?? undefined,
  });

  // 센터 선택 변경 시 URL 쿼리의 franchiseId를 즉시 동기화 (최초 마운트는 skip)
  const prevFormFranchiseIdRef = useRef<string | null>(null);
  useEffect(() => {
    const currentFranchiseId = formFranchiseId;
    if (currentFranchiseId === undefined) return;

    if (prevFormFranchiseIdRef.current === null) {
      prevFormFranchiseIdRef.current = currentFranchiseId;
      return;
    }

    if (prevFormFranchiseIdRef.current !== currentFranchiseId) {
      prevFormFranchiseIdRef.current = currentFranchiseId;

      // 뒤로가기/URL 복원으로 동일 값이 form에 반영된 경우 pageNo 초기화를 막는다.
      if (
        String(searchParams.franchiseId ?? '') ===
        String(currentFranchiseId ?? '')
      ) {
        return;
      }

      setSearchParams((prev) => ({
        ...prev,
        franchiseId: currentFranchiseId,
        pageNo: 1,
      }));
    }
  }, [formFranchiseId, searchParams.franchiseId, setSearchParams]);

  // 목록 데이터
  const { data: getSaleListMapApiData } = useGetSaleList(searchParams);
  const saleListMap = getSaleListMapApiData ?? defaultSaleListMap;
  const { data: saleStatusPrices = [] } = useGetSaleStatusPrice(searchParams);

  // 헤더에서 센터를 변경하면, 판매조회의 searchParams 및 URL 쿼리도 함께 변경되도록 동기화.
  const prevHeaderFranchiseIdRef = useRef<number | null>(null);
  useEffect(() => {
    if (headerFranchiseId == null) return;
    if (prevHeaderFranchiseIdRef.current === null) {
      prevHeaderFranchiseIdRef.current = headerFranchiseId;
      return;
    }
    if (prevHeaderFranchiseIdRef.current === headerFranchiseId) return;
    prevHeaderFranchiseIdRef.current = headerFranchiseId;

    const currentSearchFranchiseId =
      searchParams.franchiseId == null ? -1 : Number(searchParams.franchiseId);
    if (currentSearchFranchiseId === headerFranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: String(headerFranchiseId),
      pageNo: 1,
    }));

    // 폼 내부 franchiseId도 맞춰 둔다 (HQ에서는 필터 셀렉트, 점포에서는 숨겨진 필드이지만 일관성 유지)
    form.setValue(
      'franchiseId',
      headerFranchiseId === -1 ? null : String(headerFranchiseId),
    );
  }, [headerFranchiseId, searchParams.franchiseId, setSearchParams, form]);

  // 날짜가 비어있을 때만 초기화 (franchiseId는 useFranchiseIdForFilter가 관리 — 덮어쓰지 않도록 prev만 갱신)
  useEffect(() => {
    if (searchParams.franchiseId == null) return;
    if (searchParams.startDate && searchParams.endDate) return;
    const today = dayjs().format('YYYY-MM-DD');
    const sixMonthsAgo = dayjs().subtract(6, 'month').format('YYYY-MM-DD');
    setSearchParams((prev) => ({
      ...prev,
      startDate: sixMonthsAgo,
      endDate: today,
    }));
    form.setValue('startDate', sixMonthsAgo);
    form.setValue('endDate', today);
  }, [
    searchParams.franchiseId,
    searchParams.startDate,
    searchParams.endDate,
    setSearchParams,
    form,
  ]);

  useEffect(() => {
    form.setValue('pageNo', searchParams.pageNo);
  }, [searchParams.pageNo]);

  // URL 쿼리(searchParams)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit: SubmitHandler<SaleListSearchParamType> = (submitData) => {
    searchParamsNavigation('sales/management', { ...submitData, pageNo: 1 });
    setSearchParams((prev) => ({ ...prev, ...submitData, pageNo: 1 }));
  };

  return (
    <>
      <h3 className="page_title mb-20px">판매조회</h3>

      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
        <StatusPriceSummary statusPrices={saleStatusPrices} />
        <List
          saleListMap={saleListMap}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />
      </FormProvider>
    </>
  );
}
