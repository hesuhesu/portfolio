/**
 * @file 신고서 업로드
 * @description GET /api/declaration · POST /api/declaration/upload · DELETE /api/declaration
 */
import { useMemo } from 'react';
import SearchFilterActions from '../../../common/components/button/SearchFilterActions';
import TotalBtn from '../../../common/components/button/TotalBtn';
import EmptyTr from '../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../common/components/pagination/PaginationMain';
import CustomSelectC from '../../../common/components/selectbox/CustomSelectC';
import TableColumnFilterRow from '../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../common/hooks/useTableColumnFilters';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { formatNumberComma } from '../../../common/utils/format';
import { fromSearchField } from '../../../common/utils/searchField';
import { getTableRowNumber } from '../../../common/utils/tableRowNumber';
import { getTableSortClass } from '../../../common/utils/tableSort';
import {
  DECLARATION_LIST_COLUMNS,
  DECLARATION_LIST_PAGE_SIZE,
  DECLARATION_TABLE_COL_SPAN,
} from './hooks/declarationUploadColumns';
import {
  DECLARATION_SEARCH_PLACEHOLDER,
  formatDeclarationCell,
  getDeclarationRowKey,
  IMPORT_TYPE_FILTER_OPTIONS,
  TRADE_TYPE_FILTER_OPTIONS,
} from './hooks/declarationUploadDisplay';
import { useDeclarationUploadPage } from './hooks/useDeclarationUploadPage';

/** 체크박스·No. 제외, 데이터 컬럼만 필터 */
const FILTER_COLUMNS = [
  { key: 'select', filterable: false },
  { key: 'id', filterable: false },
  ...DECLARATION_LIST_COLUMNS.map((column) => ({ key: column.key })),
];
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const DeclarationUpload = () => {
  const {
    canEdit,
    fileInputRef,
    searchKeywordInput,
    setSearchKeywordInput,
    searchParams,
    contents,
    totalCount,
    isFetched,
    currentPage,
    listOffset,
    selectedMap,
    selectableKeys,
    isAllSelected,
    isSelectIndeterminate,
    isUploadPending,
    isDeletePending,
    selectedCount,
    handleSearch,
    handleFilterReset,
    handleTradeTypeSelect,
    handleImportTypeSelect,
    handleSortColumn,
    handleColumnFiltersChange,
    handleToggleSelectAll,
    handleRowClick,
    toggleSelectRow,
    handleExcelUploadClick,
    handleExcelFileChange,
    handleDeleteSelected,
  } = useDeclarationUploadPage();

  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    handleColumnFiltersChange(nextFilters);
  };

  const sortBy = searchParams.sortBy ?? '';
  const sortDirection = searchParams.sortDirection ?? '';

  return (
    <MotionPage>
      <div className='shipdoc-upload-page'>
        <MotionExclude>
          <h3 className='title mb-26px'>신고서 업로드</h3>
        </MotionExclude>

        <section className='filter_sec mb-20px'>
          <article className='filter_contents_wrap'>
            <div className='select-label'>
              <span>검색어</span>
            </div>
            <input
              type='text'
              className='my_input w-280px'
              placeholder={DECLARATION_SEARCH_PLACEHOLDER}
              value={searchKeywordInput}
              onChange={(e) => setSearchKeywordInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch();
                }
              }}
            />
          </article>

          <CustomSelectC
            options={TRADE_TYPE_FILTER_OPTIONS}
            value={searchParams.transactionType ?? ''}
            onSelect={handleTradeTypeSelect}
            className='w-160px'
            selectLabel='거래구분'
          />

          <CustomSelectC
            options={IMPORT_TYPE_FILTER_OPTIONS}
            value={searchParams.importType ?? ''}
            onSelect={handleImportTypeSelect}
            className='w-180px'
            selectLabel='수입종류'
          />

          <SearchFilterActions
            searchType='button'
            onSearch={handleSearch}
            onReset={handleFilterReset}
          />
        </section>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>신고서 업로드 목록</p>
            <div className='flex_row_center g-10px'>
              <TotalBtn
                btnText='삭제'
                className='line plr-12px'
                onClick={handleDeleteSelected}
                disabled={!canEdit || isDeletePending || selectedCount === 0}
              />
              <TotalBtn
                btnText='엑셀 업로드'
                className='line upload plr-12px'
                onClick={handleExcelUploadClick}
                disabled={!canEdit || isUploadPending}
              />
            </div>
          </div>

          <div className='contents_sec_main'>
            <input
              ref={fileInputRef}
              type='file'
              accept='.xlsx,.xls'
              aria-hidden
              style={{ display: 'none' }}
              onChange={handleExcelFileChange}
            />

            <div className='search_result mb-20px'>
              검색 결과 <b>{formatNumberComma(totalCount ?? 0)}</b>건
              {selectedCount > 0 ? (
                <>
                  {' '}
                  · 선택 <b>{formatNumberComma(selectedCount)}</b>건
                </>
              ) : null}
            </div>

            <div className='table_wrap table_border mb-20px'>
              <table className='my_table' style={{ minWidth: '5660px' }}>
                <colgroup>
                  <col style={{ width: '48px' }} />
                  <col style={{ width: '60px' }} />
                  {DECLARATION_LIST_COLUMNS.map((column) => (
                    <col key={column.key} style={{ width: column.width }} />
                  ))}
                </colgroup>
                <thead>
                  <tr>
                    <th>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        checked={isAllSelected}
                        ref={(el) => {
                          if (el) {
                            el.indeterminate = isSelectIndeterminate;
                          }
                        }}
                        onChange={handleToggleSelectAll}
                        disabled={selectableKeys.length === 0}
                        aria-label='전체 선택'
                      />
                    </th>
                    <th
                      className='pointer'
                      onClick={() => handleSortColumn('id')}
                    >
                      No.
                      <div
                        className={getTableSortClass(
                          'id',
                          sortBy,
                          sortDirection,
                        )}
                      />
                    </th>
                    {DECLARATION_LIST_COLUMNS.map((column) => (
                      <th
                        key={column.key}
                        className={column.sortable ? 'pointer' : undefined}
                        onClick={() => {
                          if (column.sortable) {
                            handleSortColumn(column.key);
                          }
                        }}
                      >
                        {column.label}
                        {column.sortable ? (
                          <div
                            className={getTableSortClass(
                              column.key,
                              sortBy,
                              sortDirection,
                            )}
                          />
                        ) : null}
                      </th>
                    ))}
                  </tr>
                  <TableColumnFilterRow
                    columns={FILTER_COLUMNS}
                    values={draftFilters}
                    onChange={setDraftFilter}
                    onSearch={handleColumnSearch}
                  />
                </thead>
                <tbody>
                  {!isFetched ? (
                    <EmptyTr
                      colSpan={DECLARATION_TABLE_COL_SPAN}
                      msg='목록을 불러오는 중입니다.'
                    />
                  ) : contents.length === 0 ? (
                    <EmptyTr
                      colSpan={DECLARATION_TABLE_COL_SPAN}
                      msg='검색 결과가 없습니다.'
                    />
                  ) : (
                    contents.map((row, rowIndex) => {
                      const rowKey = getDeclarationRowKey(row);
                      const isSelected =
                        rowKey != null && selectedMap[rowKey] != null;

                      return (
                        <tr
                          key={rowKey ?? `row-${listOffset}-${rowIndex}`}
                          className='pointer'
                          onClick={() => handleRowClick(row)}
                        >
                          <td onClick={(e) => e.stopPropagation()}>
                            <input
                              type='checkbox'
                              className='my_checkbox'
                              checked={isSelected}
                              disabled={!rowKey}
                              onChange={() => toggleSelectRow(row)}
                              onClick={(e) => e.stopPropagation()}
                              aria-label='행 선택'
                            />
                          </td>
                          <td>
                            {getTableRowNumber({
                              index: rowIndex,
                              page: currentPage,
                              pageSize: DECLARATION_LIST_PAGE_SIZE,
                              totalCount,
                              sortBy,
                              sortDirection,
                              offset: listOffset,
                            })}
                          </td>
                          {DECLARATION_LIST_COLUMNS.map((column) => (
                            <td key={column.key}>
                              {formatDeclarationCell(row, column)}
                            </td>
                          ))}
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className='contents_bottom_wrap'>
              <PaginationMain
                totalCount={totalCount}
                limit={DECLARATION_LIST_PAGE_SIZE}
              />
            </div>
          </div>
        </section>
      </div>
    </MotionPage>
  );
};

export default DeclarationUpload;
