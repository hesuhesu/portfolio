/**
 * @file 개인정보처리방침 정보 표
 * @description MD 표 데이터 그대로 렌더 (별도 캡션·요약 없음)
 */
import { useMemo } from 'react';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';

interface PrivacyPolicyInfoTableProps {
  headers: string[];
  rows: string[][];
}

/** 개인정보처리방침 본문 표 */
const PrivacyPolicyInfoTable = ({
  headers,
  rows,
}: PrivacyPolicyInfoTableProps) => {
  // 헤더 개수에 맞춰 컬럼 필터 키 생성
  const FILTER_COLUMNS = useMemo(
    () => headers.map((_, colIndex) => ({ key: `col-${colIndex}` })),
    [headers],
  );
  const FILTER_KEYS = useMemo(
    () => FILTER_COLUMNS.map((column) => column.key),
    [FILTER_COLUMNS],
  );
  // 정적 콘텐츠 — 서버 API 없음, appliedFilters로 클라이언트 필터
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(FILTER_KEYS);

  const visibleRows = useMemo(
    () =>
      filterRowsByColumnFilters(rows, appliedFilters, (row, columnKey) => {
        const idx = Number(columnKey.replace('col-', ''));
        return Number.isNaN(idx) ? undefined : row[idx];
      }),
    [rows, appliedFilters],
  );

  return (
    <div className='privacy-policy-main__table-wrap'>
      <div className='table_wrap table_border'>
        <table className='my_table privacy-policy-main__table minw-670px'>
          <colgroup>
            {headers.map((_, colIndex) => (
              <col key={`col-${colIndex}`} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {headers.map((header, colIndex) => (
                <th key={`th-${colIndex}`}>{header}</th>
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
              <tr key={`tr-${rowIndex}`}>
                {headers.map((_, colIndex) => (
                  <td
                    key={`td-${rowIndex}-${colIndex}`}
                    className={colIndex === 0 ? 't-left' : undefined}
                  >
                    {row[colIndex] ?? '—'}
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

export default PrivacyPolicyInfoTable;
