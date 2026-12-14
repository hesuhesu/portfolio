/**
 * @file 업체 지시사항 목록 테이블
 * @description 정렬 · 페이지네이션 · 상세 이동(state로 행 전달)
 */
import { useMemo } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow from '../../../../../common/components/table/TableColumnFilterRow';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount } from '../../../../../common/utils/format';
import { fromSearchField } from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import {
  getListSortClass,
  getNextListSort,
} from '../../../../business-management/main/hooks/listSort';
import type {
  GetSpecialsCompanyInstructionsApiForm,
  GetSpecialsCompanyInstructionsForm,
  GetSpecialsCompanyInstructionsFormContents,
} from '../../../../../interfaces/업체지시사항';
import {
  formatCreatedAt,
  getAuthorName,
  getListContentLabel,
  LIST_PAGE_SIZE,
  type CompanyInstructionLocationState,
} from '../../utils/companyInstructionsUtils';

const COMPANY_INSTRUCTION_FILTER_COLUMNS = [
  { key: 'id', filterable: false },
  { key: 'title' },
  { key: 'author' },
  { key: 'createdAt' },
];
const COMPANY_INSTRUCTION_FILTER_KEYS = COMPANY_INSTRUCTION_FILTER_COLUMNS.map(
  (column) => column.key,
);

interface ListProps {
  listData: GetSpecialsCompanyInstructionsForm;
  searchParams: GetSpecialsCompanyInstructionsApiForm;
  isFetched: boolean;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

const List = ({
  listData,
  searchParams,
  isFetched,
  onSortChange,
  onColumnFiltersChange,
}: ListProps) => {
  const { canEdit } = useMenuPermission(4);
  const { goToNavigation } = useGoToNavigation();
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(COMPANY_INSTRUCTION_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listContents = listData.contents ?? [];
  const totalCount = listData.totalCount ?? 0;
  const currentPage = Number(searchParams.page || listData.page || 1);
  const pageSize = Number(searchParams.size || listData.size || LIST_PAGE_SIZE);

  const displayTotalCount = formatDisplayCount(totalCount, isFetched);

  const handleSortColumn = (columnId: string) => {
    const next = getNextListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleRegister = () => {
    goToNavigation('significant/company-instructions/register', {}, false);
  };

  const handleDetail = (item: GetSpecialsCompanyInstructionsFormContents) => {
    if (!item.id) return;

    const state: CompanyInstructionLocationState = { instruction: item };
    goToNavigation(
      `significant/company-instructions/detail/${item.id}`,
      state,
      false,
    );
  };

  const renderRow = (
    item: GetSpecialsCompanyInstructionsFormContents,
    index: number,
  ) => {
    if (!item.id) return null;

    const rowNo = getTableRowNumber({
      index,
      page: currentPage,
      pageSize,
      totalCount,
      sortBy: searchParams.sortBy,
      sortDirection: searchParams.sortDirection,
    });

    return (
      <tr key={item.id} className='pointer' onClick={() => handleDetail(item)}>
        <td>{rowNo}</td>
        <td className='t-left'>{getListContentLabel(item)}</td>
        <td>{getAuthorName(item)}</td>
        <td>{formatCreatedAt(item.createdAt)}</td>
      </tr>
    );
  };

  return (
    <section className='contents_sec maxw-1200px'>
      <div className='contents_header'>
        <p className='c_header_title'>업체 지시사항 목록</p>
        {canEdit && (
          <TotalBtn
            btnText='+ 등록'
            className='color1 plr-12px'
            onClick={handleRegister}
          />
        )}
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border mb-20px'>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '47%' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
            </colgroup>
            <thead>
              <tr>
                <th className='pointer' onClick={() => handleSortColumn('id')}>
                  No.
                  <div
                    className={getListSortClass(
                      'id',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('title')}
                >
                  내용
                  <div
                    className={getListSortClass(
                      'title',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                {/* 작성자 정렬 — API sortBy는 createdBy 아님 author (백엔드 created_mi.name) */}
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('author')}
                >
                  작성자
                  <div
                    className={getListSortClass(
                      'author',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('createdAt')}
                >
                  작성일자
                  <div
                    className={getListSortClass(
                      'createdAt',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
              </tr>
              <TableColumnFilterRow
                columns={COMPANY_INSTRUCTION_FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={handleColumnSearch}
              />
            </thead>
            <tbody>
              {listContents.length === 0 && isFetched && (
                <EmptyTr colSpan={4} msg='데이터 자료가 없습니다.' />
              )}
              {listContents.map(renderRow)}
            </tbody>
          </table>
        </div>
        <div className='contents_bottom_wrap'>
          <PaginationMain totalCount={totalCount} limit={pageSize} />
        </div>
      </div>
    </section>
  );
};

export default List;
