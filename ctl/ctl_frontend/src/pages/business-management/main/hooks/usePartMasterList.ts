/**
 * @file 품목 목록 정렬·페이징 조립
 * @description 서버 페이징 + 정렬 활성 시 전체 행 조회 후 클라이언트 정렬·슬라이스
 * @see Tab2.tsx — 목록 테이블
 * @see partMasterColumns.ts — 정렬 값 추출
 */
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { SearchFieldItem } from '../../../../common/utils/searchField';
import { useGetCompanyCompanyIdPartMasterRows } from '../../../../hooks/파트마스터/useGetCompanyCompanyIdPartMasterRows';
import {
  GetCompanyCompanyIdPartMasterColumnsForm,
  GetCompanyCompanyIdPartMasterRowsFormContents,
} from '../../../../interfaces/파트마스터';
import { sortPartMasterRows } from './partMasterColumns';
import { fetchAllPartMasterRows } from './usePartMasterExcel';

type UsePartMasterListParams = {
  companyId: number;
  searchKeyword: string;
  searchField: SearchFieldItem[];
  page: number;
  pageSize: number;
  sortBy: string;
  sortDirection: string;
  columnDefs: GetCompanyCompanyIdPartMasterColumnsForm[];
  enabled?: boolean;
};

type UsePartMasterListResult = {
  listContents: GetCompanyCompanyIdPartMasterRowsFormContents[];
  totalCount: number;
  isListFetched: boolean;
};

/** 품목 목록 — 정렬 해제 시 서버 페이징, 정렬 시 전체 조회 후 클라이언트 페이징 */
export const usePartMasterList = ({
  companyId,
  searchKeyword,
  searchField,
  page,
  pageSize,
  sortBy,
  sortDirection,
  columnDefs,
  enabled = true,
}: UsePartMasterListParams): UsePartMasterListResult => {
  const isSortActive = Boolean(sortBy && sortDirection);

  const { data: partMasterList, isFetched: isServerListFetched } =
    useGetCompanyCompanyIdPartMasterRows(
      enabled && !isSortActive
        ? {
            companyId: String(companyId),
            searchKeyword,
            searchField,
            page: String(page),
            size: String(pageSize),
          }
        : undefined,
    );

  // 정렬 경로: searchField도 서버 전체 조회에 포함 (클라이언트 슬라이스만)
  const { data: allRows = [], isFetched: isAllRowsFetched } = useQuery({
    queryKey: [
      'getCompanyCompanyIdPartMasterRowsAll',
      companyId,
      searchKeyword,
      searchField,
    ],
    queryFn: () =>
      fetchAllPartMasterRows(companyId, searchKeyword, searchField),
    enabled: enabled && isSortActive,
  });

  const sortedRows = useMemo(() => {
    if (!isSortActive) return [];
    return sortPartMasterRows(
      allRows,
      sortBy,
      sortDirection as 'ASC' | 'DESC',
      columnDefs,
    );
  }, [allRows, columnDefs, isSortActive, sortBy, sortDirection]);

  if (isSortActive) {
    const startIndex = (page - 1) * pageSize;
    return {
      listContents: sortedRows.slice(startIndex, startIndex + pageSize),
      totalCount: sortedRows.length,
      isListFetched: isAllRowsFetched,
    };
  }

  return {
    listContents: partMasterList?.contents ?? [],
    totalCount: partMasterList?.totalCount ?? 0,
    isListFetched: isServerListFetched,
  };
};
