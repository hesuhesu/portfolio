import Filter from '../features/Filter';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { defaulGetRepairFranchiseIdListApiForm } from '../interface/management';
import { useGetRepairFranchiseIdList } from '../hooks/useGetRepairFranchiseIdList';
import RepairList from '../features/RepairList';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';
import { FormProvider, useForm } from 'react-hook-form';
import type { GetRepairFranchiseIdListApiForm } from '../interface/management';
import { useEffect } from 'react';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import {
  franchiseIdAtom,
  hqFranchiseIdAtom,
  jwtInfo,
} from '../../../common/state';

const Management = () => {
  const jwt = useAtomValue(jwtInfo);
  // 본부는 hqFranchiseIdAtom — useFranchiseIdForFilter와 동일 atom (ReturnsList 패턴)
  const selectedFranchiseId = useAtomValue(
    jwt?.role === '1' ? hqFranchiseIdAtom : franchiseIdAtom,
  );
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams(defaulGetRepairFranchiseIdListApiForm);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetRepairFranchiseIdListApiForm>({
    defaultValues: searchParams,
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) =>
      form.setValue('franchiseId', v === -1 ? null : v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
    pathsWhereHqTreatedAsAll: ['repair/management'],
  });

  const { data: postRepairFranchiseIdList } =
    useGetRepairFranchiseIdList(searchParams);

  // 가맹점 진입 시 franchiseId만 URL에 있고 기간이 비어있을 수 있음 → 기간 세팅 후 조회되도록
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
  }, [
    searchParams.franchiseId,
    searchParams.startDate,
    searchParams.endDate,
    form,
    setSearchParams,
  ]);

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
      franchiseId: selectedFranchiseId,
      pageNo: 1,
    }));
  }, [selectedFranchiseId, searchParams.franchiseId, setSearchParams]);

  const handleSearchParamsNavigation = (
    path: string,
    queryObj: Partial<Record<string, unknown>>,
    replace?: boolean,
  ) => {
    searchParamsNavigation(path, queryObj, replace);
    setSearchParams((prev) => ({ ...prev, ...queryObj }));
  };

  return (
    <>
      <h3 className="page_title mb-20px">수리조회</h3>
      <FormProvider {...form}>
        <Filter
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          searchParamsNavigation={handleSearchParamsNavigation}
          getFranchise={getFranchise}
        />
      </FormProvider>
      <RepairList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        postRepairFranchiseIdList={postRepairFranchiseIdList}
      />
    </>
  );
};

export default Management;
