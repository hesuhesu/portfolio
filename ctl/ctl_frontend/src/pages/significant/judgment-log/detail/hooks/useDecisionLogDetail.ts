/**
 * @file 판단로그 상세 데이터 hook
 * @description navigate state · 상세 API · 목록 캐시 fallback
 * @apis GET /api/specials/decision-logs/{id}
 */
import { useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetSpecialsDecisionLogs } from '../../../../../hooks/판단로그/useGetSpecialsDecisionLogs';
import { useGetSpecialsDecisionLogsId } from '../../../../../hooks/판단로그/useGetSpecialsDecisionLogsId';
import type { GetSpecialsDecisionLogsIdForm } from '../../../../../interfaces/판단로그';
import {
  DECISION_LOGS_QUERY_KEY,
  normalizeListResult,
  type DecisionLogLocationState,
} from '../../utils/decisionLogUtils';

const normalizeDetailResult = (
  raw: unknown,
): GetSpecialsDecisionLogsIdForm | undefined => {
  if (!raw || Array.isArray(raw)) return undefined;
  return raw as GetSpecialsDecisionLogsIdForm;
};

export const useDecisionLogDetail = (id?: string) => {
  const location = useLocation();
  const qc = useQueryClient();

  const stateItem = (location.state as DecisionLogLocationState | null)
    ?.decisionLog;

  const cachedItem = useMemo(() => {
    if (!id) return undefined;

    const entries = qc.getQueriesData<unknown>({
      queryKey: [DECISION_LOGS_QUERY_KEY],
    });

    for (const [, data] of entries) {
      const contents = normalizeListResult(data).contents ?? [];
      const found = contents.find((row) => String(row.id) === id);
      if (found) return found;
    }

    return undefined;
  }, [id, qc]);

  const resolvedEarly = stateItem ?? cachedItem;

  const { data: rawDetail, isFetched: isDetailFetched } =
    useGetSpecialsDecisionLogsId(id ? { id } : undefined);

  const detailFromApi = useMemo(
    () => normalizeDetailResult(rawDetail),
    [rawDetail],
  );

  const { data: fallbackList, isFetched: isFallbackFetched } =
    useGetSpecialsDecisionLogs(
      id && !resolvedEarly && !detailFromApi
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
    if (detailFromApi) return detailFromApi;
    if (resolvedEarly) return resolvedEarly;

    const contents = normalizeListResult(fallbackList).contents ?? [];
    return contents.find((row) => String(row.id) === id);
  }, [detailFromApi, resolvedEarly, fallbackList, id]);

  const isReady =
    !id ||
    Boolean(detailFromApi) ||
    Boolean(resolvedEarly) ||
    isDetailFetched ||
    isFallbackFetched;

  return { item, isReady };
};
