/**
 * @file 최종 결과지 메인
 * @description URL 쿼리 기반 필터·목록 조회 (step6 최종 검증 데이터)
 * @apis GET /api/results
 */
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { MENU_ID } from '../../../../common/utils/menuPermissionUtils';
import { toSearchField } from '../../../../common/utils/searchField';
import { useGetResults } from '../../../../hooks/최종결과지/useGetResults';
import type { GetResultsApiForm } from '../../../../interfaces/최종결과지';
import {
  buildDefaultSearchParams,
  normalizeResultsList,
} from '../utils/finalResultsUtils';
import Filter from './features/Filter';
import List from './features/List';

const FINAL_RESULTS_ROUTE = 'work-process-status/final-results';

const defaultSearchParams = buildDefaultSearchParams();

const Main = () => {
  const { canView } = useMenuPermission(MENU_ID.workProcessStatus);

  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultSearchParams);

  const form = useForm<GetResultsApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: rawList, isFetched } = useGetResults(
    canView ? searchParams : undefined,
  );

  const listData = normalizeResultsList(rawList);

  const onFilterSubmit = (data: GetResultsApiForm) => {
    if (!canView) return;

    searchParamsNavigation(
      FINAL_RESULTS_ROUTE,
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 기간·검색어를 기본값으로 복원 */
  const onFilterReset = () => {
    if (!canView) return;
    searchParamsNavigation(
      FINAL_RESULTS_ROUTE,
      buildDefaultSearchParams(),
      false,
    );
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    if (!canView) return;

    searchParamsNavigation(
      FINAL_RESULTS_ROUTE,
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    if (!canView) return;
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      FINAL_RESULTS_ROUTE,
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  if (!canView) {
    return (
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>최종 결과지</h3>
        </MotionExclude>
        <section className='contents_sec'>
          <div className='contents_sec_main'>
            <p className='f-14px t-777'>최종 결과지 열람 권한이 없습니다.</p>
          </div>
        </section>
      </MotionPage>
    );
  }

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>최종 결과지</h3>
        </MotionExclude>
        <Filter onSubmit={onFilterSubmit} onReset={onFilterReset} />
        <List
          listData={listData}
          searchParams={searchParams}
          isFetched={isFetched}
          onSortChange={onSortChange}
          onColumnFiltersChange={onColumnFiltersChange}
        />
      </MotionPage>
    </FormProvider>
  );
};

export default Main;
