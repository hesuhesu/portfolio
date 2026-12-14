/**
 * @file 업무 진행 현황 메인
 * @description URL 쿼리 기반 필터·목록·통계 조회
 */
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useMenuPermission } from '../../../common/hooks/useMenuPermission';
import { MENU_ID } from '../../../common/utils/menuPermissionUtils';
import { toSearchField } from '../../../common/utils/searchField';
import { useGetProgress } from '../../../hooks/업무진행현황/useGetProgress';
import {
  defaultGetProgressApiForm,
  GetProgressApiForm,
  GetProgressForm,
} from '../../../interfaces/업무진행현황';
import Filter from './features/Filter';
import List from './features/List';
import Statistics from './features/Statistics';

const emptyProgressList: GetProgressForm = {
  contents: [],
  totalCount: 0,
  statistics: {
    total: 0,
    waitingCount: 0,
    completeCount: 0,
    autoCount: 0,
    requestCount: 0,
  },
};

const Main = () => {
  const { canView } = useMenuPermission(MENU_ID.workProcessStatus);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetProgressApiForm,
  );

  const form = useForm<GetProgressApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: getProgress } = useGetProgress(
    canView ? searchParams : undefined,
  );

  const onFilterSubmit = (data: GetProgressApiForm) => {
    if (!canView) return;
    searchParamsNavigation(
      'work-process-status',
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 기간·등급·상태·검색어를 기본값으로 복원 */
  const onFilterReset = () => {
    if (!canView) return;
    searchParamsNavigation(
      'work-process-status',
      { ...defaultGetProgressApiForm },
      false,
    );
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    if (!canView) return;
    searchParamsNavigation(
      'work-process-status',
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    if (!canView) return;
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      'work-process-status',
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  if (!canView) {
    return (
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>업무 진행 현황</h3>
        </MotionExclude>
        <section className='contents_sec'>
          <div className='contents_sec_main'>
            <p className='f-14px t-777'>업무 진행 현황 열람 권한이 없습니다.</p>
          </div>
        </section>
      </MotionPage>
    );
  }

  const progressData = getProgress ?? emptyProgressList;

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>업무 진행 현황</h3>
        </MotionExclude>
        <Filter onSubmit={onFilterSubmit} onReset={onFilterReset} />
        <Statistics statistics={progressData.statistics} />
        <List
          getProgress={progressData}
          searchParams={searchParams}
          onSortChange={onSortChange}
          onColumnFiltersChange={onColumnFiltersChange}
        />
      </MotionPage>
    </FormProvider>
  );
};

export default Main;
