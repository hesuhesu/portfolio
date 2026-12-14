/**
 * @file 서비스 이용약관 정보 표
 * @description 약관 페이지 전용 — my_table 기반 데이터 표
 */
import { useMemo } from 'react';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import type { TermsTableColumn } from '../hooks/termsOfServiceContent';

interface TermsInfoTableProps {
  caption: string;
  columns: TermsTableColumn[];
  rows: Record<string, string>[];
}

/** 약관 본문 내 참고 표 */
const TermsInfoTable = ({ caption, columns, rows }: TermsInfoTableProps) => {
  const FILTER_COLUMNS = useMemo(
    () => columns.map((column) => ({ key: column.key })),
    [columns],
  );
  const FILTER_KEYS = useMemo(
    () => FILTER_COLUMNS.map((column) => column.key),
    [FILTER_COLUMNS],
  );
  // 정적 콘텐츠 — 서버 API 없음, appliedFilters로 클라이언트 필터
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(FILTER_KEYS);

  const visibleRows = useMemo(
    () => filterRowsByColumnFilters(rows, appliedFilters),
    [rows, appliedFilters],
  );

  return (
    <div className='terms-of-service-main__table-wrap'>
      <p className='terms-of-service-main__table-caption'>{caption}</p>
      <div className='table_wrap table_border'>
        <table className='my_table terms-of-service-main__table'>
          <colgroup>
            {columns.map((column) => (
              <col
                key={column.key}
                style={column.width ? { width: column.width } : undefined}
              />
            ))}
          </colgroup>
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={
                    column.align === 'left'
                      ? 't-left'
                      : column.align === 'right'
                        ? 't-right'
                        : undefined
                  }
                >
                  {column.label}
                </th>
              ))}
            </tr>
            <TableColumnFilterRow
              columns={FILTER_COLUMNS}
              values={draftFilters}
              onChange={setDraftFilter}
              onSearch={applyColumnFilter}
            />
          </thead>
          <tbody>
            {visibleRows.map((row, rowIndex) => (
              <tr key={`${caption}-row-${rowIndex}`}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={
                      column.align === 'left'
                        ? 't-left'
                        : column.align === 'right'
                          ? 't-right'
                          : undefined
                    }
                  >
                    {row[column.key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TermsInfoTable;
