/**
 * @file 테이블 헤더 아래 컬럼별 검색 필터 행
 * @description 기능 연동 전 UI·다중 필터 상태 바인딩용. 검색 버튼/Enter 시 onSearch(columnKey) 호출.
 */

import React from 'react';
import './my-table-enhance.scss';

export type TableColumnFilterColumn = {
  /** 컬럼 식별자 (필터 state key) */
  key: string;
  /** false면 빈 셀만 렌더 (No. 등) */
  filterable?: boolean;
  placeholder?: string;
};

/** 정렬 컬럼 정의 → 필터 행 컬럼 (기본: id=No. 제외) */
export const buildTableFilterColumns = (
  columns: ReadonlyArray<{ id: string }>,
  options?: { excludeKeys?: string[] },
): TableColumnFilterColumn[] => {
  const exclude = new Set(options?.excludeKeys ?? ['id']);
  return columns.map((column) => ({
    key: column.id,
    filterable: !exclude.has(column.id),
  }));
};

export interface TableColumnFilterRowProps {
  columns: TableColumnFilterColumn[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  /** 컬럼 단위 검색 적용 (다중 필터는 컬럼별 독립 적용) */
  onSearch: (key: string) => void;
}

/** thead 두 번째 행 — 컬럼별 검색창 + 검색 버튼 */
const TableColumnFilterRow: React.FC<TableColumnFilterRowProps> = ({
  columns,
  values,
  onChange,
  onSearch,
}) => {
  return (
    <tr className='table_column_filter_row'>
      {columns.map((column) => {
        const filterable = column.filterable !== false;

        if (!filterable) {
          return <th key={column.key} />;
        }

        const value = values[column.key] ?? '';

        return (
          <th key={column.key}>
            <div className='table_column_filter_cell'>
              <div className='table_column_filter_input_wrap'>
                <input
                  type='text'
                  className='my_input'
                  placeholder={column.placeholder ?? '검색'}
                  value={value}
                  onChange={(event) =>
                    onChange(column.key, event.target.value)
                  }
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      onSearch(column.key);
                    }
                  }}
                />
                <button
                  type='button'
                  className='table_column_filter_search_btn'
                  aria-label={`${column.key} 컬럼 검색`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSearch(column.key);
                  }}
                />
              </div>
            </div>
          </th>
        );
      })}
    </tr>
  );
};

export default TableColumnFilterRow;
