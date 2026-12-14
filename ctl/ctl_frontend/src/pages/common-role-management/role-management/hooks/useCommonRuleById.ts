/**
 * @file 공통룰 단건 조회 — GET by id 미제공 시 목록에서 id 매칭
 * @description 상세·수정 화면에서 ruleId(path param)로 행 탐색
 */

import { useMemo } from 'react';
import { useGetRules } from '../../../../hooks/공통룰관리/useGetRules';
import { GetRulesApiForm } from '../../../../interfaces/공통룰관리';

const DETAIL_LOOKUP_PARAMS: GetRulesApiForm = {
  page: '1',
  size: '10000',
  searchKeyword: '',
  sortBy: '',
  sortDirection: '',
};

/** path :id → 공통룰 목록에서 단건 탐색 */
export const useCommonRuleById = (id?: string) => {
  const { data, isFetched, isLoading } = useGetRules(DETAIL_LOOKUP_PARAMS);

  const rule = useMemo(
    () =>
      data?.contents?.find((row) => String(row.id ?? '') === String(id ?? '')),
    [data?.contents, id],
  );

  return {
    rule,
    isFetched,
    isLoading,
    isFound: rule != null,
  };
};
