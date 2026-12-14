/**
 * @file 승인 로그 메인
 * @description URL 쿼리 기반 필터·목록 조회
 * @apis GET /api/critical/log
 */
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { MENU_ID } from '../../../../common/utils/menuPermissionUtils';
import { toSearchField } from '../../../../common/utils/searchField';
import { useGetCriticalLog } from '../../../../hooks/요청로그관련/useGetCriticalLog';
import type { GetCriticalLogApiForm } from '../../../../interfaces/요청로그관련';
import {
  buildDefaultSearchParams,
  normalizeCriticalLogList,
} from '../utils/approvalLogUtils';
import Filter from './features/Filter';
import List from './features/List';

const APPROVAL_LOG_ROUTE = 'approval-management/approval-log';

const defaultSearchParams = buildDefaultSearchParams();

const Main = () => {
  const { canView } = useMenuPermission(MENU_ID.approval);

  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultSearchParams);

  const form = useForm<GetCriticalLogApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: rawList, isFetched } = useGetCriticalLog(
    canView ? searchParams : undefined,
  );

  const listData = normalizeCriticalLogList(rawList);

  const onFilterSubmit = (data: GetCriticalLogApiForm) => {
    if (!canView) return;

    searchParamsNavigation(
      APPROVAL_LOG_ROUTE,
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 기간·검색어를 기본값(오늘~2년)으로 복원 */
  const onFilterReset = () => {
    if (!canView) return;
    searchParamsNavigation(
      APPROVAL_LOG_ROUTE,
      buildDefaultSearchParams(),
      false,
    );
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    if (!canView) return;

    searchParamsNavigation(
      APPROVAL_LOG_ROUTE,
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    if (!canView) return;
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      APPROVAL_LOG_ROUTE,
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  if (!canView) {
    return (
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>승인 로그</h3>
        </MotionExclude>
        <section className='contents_sec'>
          <div className='contents_sec_main'>
            <p className='f-14px t-777'>승인 로그 열람 권한이 없습니다.</p>
          </div>
        </section>
      </MotionPage>
    );
  }

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>승인 로그</h3>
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
