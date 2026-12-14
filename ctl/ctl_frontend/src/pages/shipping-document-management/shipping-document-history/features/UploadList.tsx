/**
 * @file 선적서류 내역 — 목록
 * @description GET /api/ocr/uploads 연동
 */
import { useMemo } from 'react';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import PaginationSub from '../../../../common/components/pagination/PaginationSub';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount } from '../../../../common/utils/format';
import {
  fromSearchField,
  SearchFieldItem,
} from '../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import { GetOcrUploadsFormContents } from '../../../../interfaces/OCR';
import {
  formatRemainingRetentionLabel,
  formatShippingDocumentTypeLabel,
  formatUploadedAtDisplay,
  isRetentionUrgent,
  LIST_TAB_TO_DOCUMENT_TYPE,
  SelectedShippingDocumentUpload,
  ShippingDocumentHistoryListTab,
} from '../hooks/shippingDocumentHistoryUtils';
import {
  getNextUploadListSort,
  getUploadListSortClass,
} from '../hooks/uploadListSort';

const LIST_PAGE_SIZE = 15;

const SORT_COLUMNS = [
  { id: 'id', label: 'No.' },
  { id: 'uploadedAt', label: '업로드일' },
  { id: 'documentType', label: '문서 종류' },
  { id: 'fileName', label: '파일명' },
  { id: 'invoiceNo', label: 'Invoice No.' },
  { id: 'blNo', label: 'B/L No.' },
  { id: 'remainingRetentionDays', label: '잔여 보관일' },
] as const;

const FILTER_COLUMNS = buildTableFilterColumns(SORT_COLUMNS);
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

interface UploadListProps {
  activeTab: ShippingDocumentHistoryListTab;
  onTabChange: (tab: ShippingDocumentHistoryListTab) => void;
  contents: GetOcrUploadsFormContents[];
  totalCount: number;
  isFetched: boolean;
  page: number;
  listOffset: number;
  onPageChange: (page: number) => void;
  sortBy: string;
  sortDirection: string;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  selected: SelectedShippingDocumentUpload | null;
  onSelect: (row: SelectedShippingDocumentUpload | null) => void;
  /** 상위에서 관리하는 검색 필드 값 (API 파라미터와 동기화) */
  searchField?: SearchFieldItem[];
  /** 컬럼 필터 적용 콜백 (Record → 상위에서 searchField로 변환) */
  onColumnFiltersChange?: (filters: Record<string, string>) => void;
}

const UploadList = ({
  activeTab,
  onTabChange,
  contents,
  totalCount,
  isFetched,
  page,
  listOffset,
  onPageChange,
  sortBy,
  sortDirection,
  onSortChange,
  selected,
  onSelect,
  searchField,
  onColumnFiltersChange,
}: UploadListProps) => {
  const displayTotalCount = formatDisplayCount(totalCount, isFetched);
  // URL/상위 상태의 searchField → useTableColumnFilters 초기값
  const syncedFilters = useMemo(
    () => fromSearchField(searchField),
    [searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(FILTER_KEYS, syncedFilters);

  /** 필터 적용: 특정 컬럼 draft 확정 후 상위 콜백으로 searchField 반영 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange?.(nextFilters);
  };

  const renderRetentionCell = (uploadedAt?: string) => {
    const label = formatRemainingRetentionLabel(uploadedAt);
    if (label === '-') return label;
    if (isRetentionUrgent(uploadedAt)) {
      return <span className='status red2'>{label}</span>;
    }
    return label;
  };

  const handleSortColumn = (columnId: string) => {
    const next = getNextUploadListSort(columnId, sortBy, sortDirection);
    onSortChange(next.sortBy, next.sortDirection);
    onPageChange(1);
  };

  const handleRowClick = (row: GetOcrUploadsFormContents) => {
    if (selected?.id === row.id) {
      onSelect(null);
      return;
    }

    onSelect({
      id: row.id,
      invoiceNo: row.invoiceNo,
      documentType: row.documentType,
    });
  };

  const handleTabClick = (tab: ShippingDocumentHistoryListTab) => {
    if (tab === activeTab) return;
    onTabChange(tab);
    onPageChange(1);
    onSelect(null);
  };

  const renderRowNumber = (index: number) =>
    getTableRowNumber({
      index,
      page,
      pageSize: LIST_PAGE_SIZE,
      totalCount,
      sortBy,
      sortDirection,
      offset: listOffset,
    });

  const buildRowKey = (row: GetOcrUploadsFormContents, index: number) =>
    row.id != null
      ? `upload-row-${row.id}`
      : `upload-row-${listOffset}-${index}-${row.fileName ?? 'unknown'}`;

  const renderRowCell = (
    columnId: (typeof SORT_COLUMNS)[number]['id'],
    row: GetOcrUploadsFormContents,
    index: number,
  ) => {
    switch (columnId) {
      case 'id':
        return renderRowNumber(index);
      case 'uploadedAt':
        return formatUploadedAtDisplay(row.uploadedAt);
      case 'documentType':
        return formatShippingDocumentTypeLabel(row.documentType);
      case 'fileName':
        return (
          <div className='file_name icon'>
            <span className='file_name__text'>{row.fileName ?? '-'}</span>
          </div>
        );
      case 'invoiceNo':
        return row.invoiceNo ?? '-';
      case 'blNo':
        return row.blNo ?? '-';
      case 'remainingRetentionDays':
        return renderRetentionCell(row.uploadedAt);
      default:
        return '-';
    }
  };

  const renderTableBody = () => {
    if (!contents.length) {
      return <EmptyTr colSpan={SORT_COLUMNS.length} />;
    }

    return contents.map((row, index) => (
      <tr
        key={buildRowKey(row, index)}
        className={`pointer ${selected?.id === row.id ? 'active' : ''}`}
        onClick={() => handleRowClick(row)}
      >
        {SORT_COLUMNS.map((column) => (
          <td
            key={column.id}
            className={column.id === 'fileName' ? 'plr-10px' : undefined}
          >
            {renderRowCell(column.id, row, index)}
          </td>
        ))}
      </tr>
    ));
  };

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>업로드 목록</p>
      </div>
      <div className='contents_sec_main plr-0px pt-15px pb-20px'>
        <div className='menu_tab_btn_wrap mb-20px'>
          {(
            [
              ['tab1', '전체'],
              ['tab2', 'B/L'],
              ['tab3', 'Invoice'],
              ['tab4', 'P/L'],
            ] as const
          ).map(([tab, label]) => (
            <button
              key={tab}
              type='button'
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => handleTabClick(tab)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className='plr-20px'>
          <div className='search_result mb-20px'>
            검색 결과 <b>{displayTotalCount}</b>건
            {activeTab !== 'tab1' && (
              <span className='f-14px t-aaa ml-8px'>
                (
                {formatShippingDocumentTypeLabel(
                  LIST_TAB_TO_DOCUMENT_TYPE[activeTab],
                )}
                )
              </span>
            )}
          </div>

          <div className='table_wrap table_border mb-20px'>
            <table className='my_table'>
              <colgroup>
                <col style={{ width: '65px' }} />
                <col style={{ width: '105px' }} />
                <col style={{ width: '85px' }} />
                <col style={{ width: '65px' }} />
                <col style={{ width: 'auto' }} />
                <col style={{ width: 'auto' }} />
                <col style={{ width: '95px' }} />
              </colgroup>
              <thead>
                <tr>
                  {SORT_COLUMNS.map((column) => (
                    <th
                      key={column.id}
                      className={
                        column.id === 'fileName' || column.id === 'id'
                          ? 'plr-0px pointer'
                          : 'pointer'
                      }
                      onClick={() => handleSortColumn(column.id)}
                    >
                      {column.label}
                      <div
                        className={getUploadListSortClass(
                          column.id,
                          sortBy,
                          sortDirection,
                        )}
                      />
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
              <tbody>{renderTableBody()}</tbody>
            </table>
          </div>

          <div className='contents_bottom_wrap'>
            <PaginationSub
              totalCount={totalCount}
              currentPage={page}
              onChangeCallback={onPageChange}
              limit={LIST_PAGE_SIZE}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UploadList;
