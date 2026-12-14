import React, { useEffect } from 'react';
import {
  defaultReturnsListMap,
  defaultReturnsListSearchParam,
  ReturnsListSearchParamType,
} from '../interface';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import Filter from './features/Filter';
import List from './features/List';
import useGetReturnsList from './hooks/useGetReturnsList';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import dayjs from 'dayjs';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';
import { useAtomValue } from 'jotai';
import {
  franchiseIdAtom,
  hqFranchiseIdAtom,
  jwtInfo,
} from '../../../common/state';

export default function ReturnsList() {
  // 본부 헤더는 hqFranchiseIdAtom, 필터 동기화도 useFranchiseIdForFilter와 동일 atom 사용 (franchiseIdAtom만 보면 상세 진입 후 덮어쓰기 꼬임)
  const jwt = useAtomValue(jwtInfo);
  const selectedFranchiseId = useAtomValue(
    jwt?.role === '1' ? hqFranchiseIdAtom : franchiseIdAtom,
  );
  const { data: getFranchise } = useGetFranchise();

  // 목록 검색 파라미터
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams<ReturnsListSearchParamType>(
    defaultReturnsListSearchParam,
  );
  const form = useForm<ReturnsListSearchParamType>({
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

  // 목록 데이터
  const { data: getReturnsListMapApiData } = useGetReturnsList(searchParams);
  const returnsListMap = getReturnsListMapApiData ?? defaultReturnsListMap;

  // 날짜가 비어있을 때만 초기화 (franchiseId는 useFranchiseIdForFilter가 관리)
  // franchiseId가 설정된 뒤에만 날짜를 세팅해, setSearchParams 시 prev에 franchiseId가 유지되도록 함 (자동 조회 활성화)
  useEffect(() => {
    if (searchParams.franchiseId == null) return;
    if (searchParams.startDate && searchParams.endDate) return;
    const today = dayjs().format('YYYY-MM-DD');
    const sixMonthsAgo = dayjs().subtract(6, 'month').format('YYYY-MM-DD');
    form.setValue('startDate', sixMonthsAgo);
    form.setValue('endDate', today);
    setSearchParams((prev) => ({
      ...prev,
      startDate: sixMonthsAgo,
      endDate: today,
    }));
  }, [searchParams.franchiseId, searchParams.startDate, searchParams.endDate]);

  useEffect(() => {
    form.setValue('pageNo', searchParams.pageNo);
  }, [searchParams.pageNo]);

  // URL 쿼리(searchParams)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 헤더 센터 변경 시 URL/필터를 즉시 동기화하고 페이지를 1로 초기화
  useEffect(() => {
    if (selectedFranchiseId == null) return;
    const normalizedFranchiseId =
      searchParams.franchiseId == null
        ? null
        : Number(searchParams.franchiseId);
    if (normalizedFranchiseId === selectedFranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: String(selectedFranchiseId),
      pageNo: 1,
    }));
  }, [selectedFranchiseId, searchParams.franchiseId, setSearchParams]);

  const onSubmit: SubmitHandler<ReturnsListSearchParamType> = (submitData) => {
    searchParamsNavigation('returns/management', { ...submitData, pageNo: 1 });
    setSearchParams((prev) => ({ ...prev, ...submitData, pageNo: 1 }));
  };

  return (
    <>
      <h3 className="page_title mb-20px">R 관리</h3>

      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
        <List
          returnsListMap={returnsListMap}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />
      </FormProvider>
    </>
  );
}
