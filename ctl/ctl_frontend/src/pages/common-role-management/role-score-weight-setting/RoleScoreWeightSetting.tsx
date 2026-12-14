import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { toSearchField } from '../../../common/utils/searchField';
import { useGetRules } from '../../../hooks/공통룰관리/useGetRules';
import {
  defaultGetRulesApiForm,
  GetRulesApiForm,
  GetRulesForm,
} from '../../../interfaces/공통룰관리';
import Filter from './features/Filter';
import List from './features/List';
import TabSelect from './features/TabSelect';

const emptyRulesList: GetRulesForm = {
  contents: [],
  totalCount: 0,
};

const RoleScoreWeightSetting = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetRulesApiForm,
  );

  const form = useForm<GetRulesApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: getRules, isFetched: isRulesListFetched } =
    useGetRules(searchParams);

  const onSubmit = (data: GetRulesApiForm) => {
    searchParamsNavigation(
      'common-role-management/role-score-weight-setting',
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 검색어·정렬을 기본값으로 복원 */
  const onReset = () => {
    searchParamsNavigation(
      'common-role-management/role-score-weight-setting',
      { ...defaultGetRulesApiForm },
      false,
    );
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    searchParamsNavigation(
      'common-role-management/role-score-weight-setting',
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      'common-role-management/role-score-weight-setting',
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>공통 룰 관리</h3>
          <TabSelect />
        </MotionExclude>
        <Filter onSubmit={onSubmit} onReset={onReset} />
        <List
          getRules={getRules ?? emptyRulesList}
          searchParams={searchParams}
          isRulesListFetched={isRulesListFetched}
          onSortChange={onSortChange}
          onColumnFiltersChange={onColumnFiltersChange}
        />
      </MotionPage>
    </FormProvider>
  );
};

export default RoleScoreWeightSetting;
