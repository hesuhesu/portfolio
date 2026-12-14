import { useEffect, useRef } from 'react';
import useGoToNavigation from './useGoToNavigation';
import {
  buildResearchYearMonthSearchParams,
  isSelectableResearchMonth,
  parseResearchYearFromQuery,
  resolveResearchYearMonth,
} from '../utils/researchPeriodUtils';

type Options = {
  year: string;
  month: string;
  listRoute: 'project-management' | 'analysis-report';
  /** @deprecated 보정 시 모달 미사용 — 호환용 */
  pageLabel?: string;
};

/**
 * Main 목록 URL의 year/month가 선택 불가면 오류 없이 해당 연도의 마지막 선택 가능 월로 보정.
 */
export const useResearchPeriodQueryGuard = ({
  year,
  month,
  listRoute,
}: Options) => {
  const { goToNavigation } = useGoToNavigation();
  const lastCorrectedRef = useRef<string | null>(null);

  useEffect(() => {
    const yearResult = parseResearchYearFromQuery(year);
    const monthNum = Number(month);
    const valid =
      yearResult.valid && isSelectableResearchMonth(yearResult.year, monthNum);

    if (valid) {
      lastCorrectedRef.current = null;
      return;
    }

    const resolved = resolveResearchYearMonth(year, month);
    const query = buildResearchYearMonthSearchParams(
      resolved.year,
      resolved.month,
    );
    const targetKey = `${query.year}-${query.month}`;

    if (year === query.year && month === query.month) {
      return;
    }

    if (lastCorrectedRef.current === targetKey) {
      return;
    }

    lastCorrectedRef.current = targetKey;
    goToNavigation(
      `${listRoute}?year=${query.year}&month=${query.month}`,
      {},
      true,
    );
  }, [year, month, listRoute, goToNavigation]);
};
