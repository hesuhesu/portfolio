/**
 * @file 업체 지시사항 상세 데이터 hook
 * @description 상세 GET 없음 — navigate state · React Query 캐시 · 목록 fallback
 * @apis GET /api/specials/company-instructions
 */
import { useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetSpecialsCompanyInstructions } from '../../../../../hooks/업체지시사항/useGetSpecialsCompanyInstructions';
import {
  COMPANY_INSTRUCTIONS_QUERY_KEY,
  normalizeListResult,
  type CompanyInstructionLocationState,
} from '../../utils/companyInstructionsUtils';

/** 상세 화면용 단건 조회 — id 기준 */
export const useCompanyInstructionDetail = (id?: string) => {
  const location = useLocation();
  const qc = useQueryClient();

  const stateItem = (location.state as CompanyInstructionLocationState | null)
    ?.instruction;

  const cachedItem = useMemo(() => {
    if (!id) return undefined;

    const entries = qc.getQueriesData<unknown>({
      queryKey: [COMPANY_INSTRUCTIONS_QUERY_KEY],
    });

    for (const [, data] of entries) {
      const contents = normalizeListResult(data).contents ?? [];
      const found = contents.find((row) => String(row.id) === id);
      if (found) return found;
    }

    return undefined;
  }, [id, qc]);

  const resolvedEarly = stateItem ?? cachedItem;
  const shouldFetchFallback = Boolean(id) && !resolvedEarly;

  const { data: fallbackList, isFetched: isFallbackFetched } =
    useGetSpecialsCompanyInstructions(
      shouldFetchFallback
        ? {
            page: '1',
            size: '100',
            startDate: '',
            endDate: '',
            searchKeyword: '',
            sortBy: '',
            sortDirection: '',
          }
        : undefined,
    );

  const item = useMemo(() => {
    if (resolvedEarly) return resolvedEarly;

    const contents = normalizeListResult(fallbackList).contents ?? [];
    return contents.find((row) => String(row.id) === id);
  }, [resolvedEarly, fallbackList, id]);

  return {
    item,
    isReady: !id || Boolean(resolvedEarly) || isFallbackFetched,
  };
};
