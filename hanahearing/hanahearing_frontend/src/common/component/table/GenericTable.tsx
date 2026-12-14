import React, { useMemo, useState } from 'react';
import EmptyTr from '../EmptyTr';
import { clientSortRows } from '../../utils/listSort';

export interface Column<T> {
  key: keyof T | string;
  title: string;
  width?: string;
  className?: string;
  render?: (value: any, row: T, rowIndex: number) => React.ReactNode;
  onCellClick?: (value: any, row: T, rowIndex: number) => void; // ⭐ 추가
  /** false면 테이블 sorting=true여도 이 컬럼은 정렬 비활성 (관리/액션 컬럼 등) */
  sortable?: boolean;
}

export interface GenericTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T, rowIndex: number) => string;
  emptyTrMsg?: string;
  /** 선택 기능 활성화 여부 */
  checkbox?: boolean;
  selectedRows?: T[];
  setSelectedRows?: (rows: T[]) => void;
  /** 필터링 기능 활성화 여부 */
  filtering?: boolean;
  /** 정렬 기능 활성화 여부 */
  sorting?: boolean;
}

export const GenericTable = <T,>({
  columns,
  data,
  onRowClick,
  rowClassName,
  emptyTrMsg,
  checkbox = false,
  selectedRows = [],
  setSelectedRows,
  filtering = false,
  sorting = false,
}: GenericTableProps<T>) => {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [sorts, setSorts] = useState<Record<string, 'asc' | 'desc' | null>>({});

  const allSelected = useMemo(
    () => data?.length > 0 && selectedRows?.length === data?.length,
    [data, selectedRows],
  );

  const filteredData = useMemo(() => {
    const baseData = data ?? [];
    if (!filtering) return baseData;
    return baseData.filter((row) =>
      Object.entries(filters).every(([key, value]) =>
        value ? String((row as any)[key]).includes(value) : true,
      ),
    );
  }, [data, filters, filtering]);

  const sortedData = useMemo(() => {
    const baseData = filteredData ?? [];
    if (!sorting) return baseData;
    // 가나다(ko)·NULLS LAST — clientSortRows와 동일 기준
    let sorted = [...baseData];
    Object.entries(sorts).forEach(([key, direction]) => {
      if (direction) {
        sorted = clientSortRows(sorted, key, direction);
      }
    });
    return sorted;
  }, [filteredData, sorts, sorting]);

  const toggleSelectAll = () => {
    if (!setSelectedRows) return;
    if (allSelected) {
      setSelectedRows([]);
    } else {
      setSelectedRows([...data]);
    }
  };

  const toggleSelectRow = (row: T) => {
    if (!setSelectedRows) return;
    const exists = selectedRows?.some((r) => r === row);
    if (exists) {
      setSelectedRows(selectedRows?.filter((r) => r !== row));
    } else {
      setSelectedRows([...selectedRows, row]);
    }
  };

  const cycleSort = (key: string) => {
    setSorts((prev) => {
      const current = prev[key];
      if (current === 'asc') return { ...prev, [key]: 'desc' };
      if (current === 'desc') return { ...prev, [key]: null };
      return { ...prev, [key]: 'asc' };
    });
  };

  return (
    <div className="table_scroll mb-25px">
      <table className="table table-bordered my_table">
        <colgroup>
          {checkbox && <col style={{ width: '60px' }} />}
          {columns.map((col, idx) => (
            <col key={idx} style={{ width: col.width }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {checkbox && (
              <th>
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                />
              </th>
            )}
            {columns.map((col, idx) => {
              // 컬럼별 sortable=false면 테이블 sorting=true여도 클릭/마커 생략 (관리/액션 컬럼)
              const colSortable = sorting && col.sortable !== false;
              return (
                <th key={idx} className={col.className}>
                  <div
                    className="px-5px"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={colSortable ? { cursor: 'pointer' } : undefined}
                      onClick={() =>
                        colSortable && cycleSort(col.key as string)
                      }
                    >
                      {col.title}
                      {colSortable &&
                        (sorts[col.key as string] === 'asc'
                          ? ' 🔼'
                          : sorts[col.key as string] === 'desc'
                            ? ' 🔽'
                            : '')}
                    </div>
                    {filtering && (
                      <input
                        type="text"
                        className="form-control mt-10px"
                        placeholder="Filter"
                        value={filters[col.key as string] || ''}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            [col.key as string]: e.target.value,
                          })
                        }
                        style={{ width: '100%' }}
                      />
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData?.length > 0 ? (
            sortedData?.map((row, rowIndex) => {
              const isSelected = selectedRows.includes(row);
              return (
                <tr
                  key={rowIndex}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={rowClassName ? rowClassName(row, rowIndex) : ''}
                  style={onRowClick ? { cursor: 'pointer' } : undefined}
                >
                  {checkbox && (
                    <td className="text-center">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={isSelected}
                        onChange={() => toggleSelectRow(row)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                  )}
                  {columns.map((col, colIndex) => {
                    const value = (row as any)[col.key];
                    return (
                      <td
                        key={colIndex}
                        className={col.className}
                        onClick={(e) => {
                          if (col.onCellClick) {
                            e.stopPropagation();
                            col.onCellClick(value, row, rowIndex);
                          } else {
                            // col.onCellClick 없으면 tr onRowClick을 직접 실행
                            if (onRowClick) onRowClick(row);
                          }
                        }}
                      >
                        {col.render
                          ? col.render(value, row, rowIndex)
                          : String(value)}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          ) : (
            <EmptyTr msg={emptyTrMsg} />
          )}
        </tbody>
      </table>
    </div>
  );
};
