import type { ColDef, ColumnState, GridApi } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { AgGridReact } from 'ag-grid-react';
import React, { useCallback, useMemo, useRef, useState } from 'react';

// Full-featured AG Grid React component (TypeScript)
// - 기본 정렬, 필터
// - 컬럼 고정(pinned), 행 고정(pinned rows)
// - 컬럼 리사이징, 이동, 숨기기 (columns tool panel)
// - 헤더 체크박스(전체선택), 행 체크박스
// - 셀 편집, 커스텀 셀 렌더러(액션 버튼)
// - 페이징, CSV / Excel export
// - 컬럼 상태 저장/복원
// - 사이드바(Columns & Filters)
// - 간단한 서버 데이터 소스 교체 지점

export type RowItem = {
  id: string | number;
  name: string;
  age?: number;
  country?: string;
  role?: string;
  joined?: string; // ISO date
  [key: string]: any;
};

type Props = {
  initialData?: RowItem[];
  pageSize?: number;
  height?: number | string;
};

const defaultData: RowItem[] = [
  {
    id: 1,
    name: '희수',
    age: 28,
    country: 'KR',
    role: 'Frontend',
    joined: '2023-01-15',
  },
  {
    id: 2,
    name: '철수',
    age: 31,
    country: 'KR',
    role: 'Designer',
    joined: '2022-08-10',
  },
  {
    id: 3,
    name: '영희',
    age: 25,
    country: 'US',
    role: 'Backend',
    joined: '2021-11-05',
  },
];

// 간단한 액션 셀 렌더러 (inline component)
const ActionsCell = (props: any) => {
  const onEdit = () =>
    props.api.startEditingCell({ rowIndex: props.rowIndex, colKey: 'name' });
  const onDelete = () => props.api.applyTransaction({ remove: [props.data] });
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button onClick={onEdit} style={{ padding: '4px 8px' }}>
        Edit
      </button>
      <button onClick={onDelete} style={{ padding: '4px 8px' }}>
        Delete
      </button>
    </div>
  );
};

export default function AGGridComponent({
  initialData = defaultData,
  pageSize = 10,
  height = 500,
}: Props) {
  const gridApi = useRef<GridApi | null>(null);
  const [rowData, setRowData] = useState<RowItem[]>(initialData);
  const [pinnedTopRows, setPinnedTopRows] = useState<RowItem[]>([]);

  const [columnDefs] = useState<ColDef[]>([
    {
      headerName: 'ID',
      field: 'id',
      checkboxSelection: true,
      headerCheckboxSelection: true,
      pinned: 'left',
      width: 90,
      sortable: true,
      filter: 'agNumberColumnFilter',
    },
    {
      headerName: '이름',
      field: 'name',
      sortable: true,
      filter: 'agTextColumnFilter',
      editable: true,
      flex: 1,
    },
    {
      headerName: '나이',
      field: 'age',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 100,
      editable: true,
    },
    {
      headerName: '국가',
      field: 'country',
      sortable: true,
      filter: 'agSetColumnFilter',
      width: 120,
    },
    {
      headerName: '직무',
      field: 'role',
      filter: 'agTextColumnFilter',
      cellRenderer: (params: any) => <span>{params.value ?? '—'}</span>,
      width: 140,
    },
    {
      headerName: '입사일',
      field: 'joined',
      filter: 'agDateColumnFilter',
      sortable: true,
      width: 140,
    },
    {
      headerName: '액션',
      field: 'actions',
      cellRenderer: ActionsCell,
      pinned: 'right',
      width: 160,
      menuTabs: [],
      sortable: false,
      filter: false,
    },
  ]);

  const defaultColDef = useMemo<ColDef>(
    () => ({
      resizable: true,
      sortable: true,
      filter: true,
      minWidth: 80,
      flex: 0,
    }),
    [],
  );

  const sideBar = useMemo(
    () => ({
      toolPanels: [
        {
          id: 'columns',
          labelDefault: 'Columns',
          labelKey: 'columns',
          iconKey: 'columns',
          toolPanel: 'agColumnsToolPanel',
        },
        {
          id: 'filters',
          labelDefault: 'Filters',
          labelKey: 'filters',
          iconKey: 'filter',
          toolPanel: 'agFiltersToolPanel',
        },
      ],
      defaultToolPanel: 'columns',
    }),
    [],
  );

  const onGridReady = useCallback((params: any) => {
    gridApi.current = params.api;
    params.api.sizeColumnsToFit();
  }, []);

  const onSelectionChanged = useCallback(() => {
    const api = gridApi.current;
    if (!api) return;
    const selected = api.getSelectedRows();
    // 예: 외부 상태로 선택된 행 처리할 경우
    // setSelectedRows(selected);
  }, []);

  const onAddRow = useCallback(() => {
    const newRow: RowItem = { id: Date.now(), name: '새 사용자', role: 'N/A' };
    setRowData((prev) => [newRow, ...prev]);
    // 옵션: 그리드에 새로운 행 포커스
    setTimeout(() => gridApi.current?.ensureIndexVisible?.(0), 50);
  }, []);

  const onExportCsv = useCallback(() => {
    gridApi.current?.exportDataAsCsv({ fileName: 'export.csv' });
  }, []);

  const onExportExcel = useCallback(() => {
    // Excel export requires enterprise features in AG Grid Enterprise. If using community, use CSV or integrate third-party.
    gridApi.current?.exportDataAsExcel?.({ fileName: 'export.xlsx' } as any);
  }, []);

  // column state save/restore
  const saveColumnState = useCallback(() => {
    const state: ColumnState[] = gridApi.current?.getColumnState() ?? [];
    localStorage.setItem('ag_col_state', JSON.stringify(state));
    alert('컬럼 상태 저장 완료');
  }, []);

  const restoreColumnState = useCallback(() => {
    const raw = localStorage.getItem('ag_col_state');
    if (!raw) return alert('저장된 상태가 없습니다');
    try {
      const state: ColumnState[] = JSON.parse(raw);
      gridApi.current?.applyColumnState({ state, applyOrder: true });
      alert('컬럼 상태 복원 완료');
    } catch (e) {
      console.error(e);
      alert('복원 실패');
    }
  }, []);

  const resetColumnState = useCallback(() => {
    gridApi.current?.resetColumnState();
    alert('컬럼 상태 초기화');
  }, []);
  const togglePinnedTop = useCallback(() => {
    // 예시: 선택된 행들을 상단 고정
    const api = gridApi.current;
    if (!api) return;
    const selected = api.getSelectedRows();
    if (!selected.length) return alert('행을 선택해주세요');
    // pinnedTopRowData 사용 (React state 관리)
    setPinnedTopRows(selected);
  }, []);

  const clearPinnedTop = useCallback(() => {
    setPinnedTopRows([]);
  }, []);

  // 페이징을 클라이언트 측에서 구현
  const pagination = true;
  const paginationPageSize = pageSize;

  // 그리드 옵션 간단 노출
  const gridStyle: React.CSSProperties = { height, width: '100%' };

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}
      >
        <button onClick={onAddRow}>행 추가</button>
        <button onClick={togglePinnedTop}>선택 행 상단 고정</button>
        <button onClick={clearPinnedTop}>상단 고정 해제</button>
        <button onClick={onExportCsv}>CSV 내보내기</button>
        <button onClick={onExportExcel}>Excel 내보내기</button>
        <button onClick={saveColumnState}>컬럼 상태 저장</button>
        <button onClick={restoreColumnState}>컬럼 상태 복원</button>
        <button onClick={resetColumnState}>컬럼 상태 초기화</button>
      </div>

      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        sideBar={sideBar}
        rowSelection={'multiple'}
        animateRows={true}
        onGridReady={onGridReady}
        onSelectionChanged={onSelectionChanged}
        pagination={pagination}
        paginationPageSize={paginationPageSize}
        suppressRowClickSelection={true}
        domLayout='normal'
        rowDragManaged={true}
        enableRangeSelection={true}
        pinnedTopRowData={pinnedTopRows}
        // allow external edit -> rowData set으로 반영
        onCellValueChanged={(e) => {
          // 편집 후 로컬 상태 갱신
          setRowData((prev) =>
            prev.map((r) => (r.id === e.data.id ? e.data : r)),
          );
        }}
      />
    </div>
  );
}
