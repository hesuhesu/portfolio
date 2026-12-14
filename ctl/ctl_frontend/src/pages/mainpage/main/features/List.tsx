/**
 * @file 메인 대시보드 진행중인 업무 목록
 * @description GET /api/dashboard/works 연동
 */
import { useMemo } from 'react';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { MENU_ID } from '../../../../common/utils/menuPermissionUtils';
import { formatNumberComma } from '../../../../common/utils/format';
import {
  fromSearchField,
  type SearchFieldItem,
} from '../../../../common/utils/searchField';
import type {
  GetDashboardWorksForm,
  GetDashboardWorksFormContents,
} from '../../../../interfaces/대시보드';
import { useApprovalEmergencyMarkAction } from '../../../approval-management/approval-processing/main/hooks/useApprovalEmergencyMarkAction';
import {
  getDegreeBadgeClass,
  getStatusDisplay,
} from '../../../work-process-status/main/hooks/workProgressDisplay';
import {
  DASHBOARD_WORKS_LIST_SORT_COLUMNS,
  type DashboardWorksListSortBy,
  getDashboardWorksListSortClass,
  getNextDashboardWorksListSort,
} from '../hooks/dashboardWorksListSort';
import { formatValidationDatetimeMain } from '../hooks/dashboardWorksUtils';

const DASHBOARD_FILTER_COLUMNS = buildTableFilterColumns(
  DASHBOARD_WORKS_LIST_SORT_COLUMNS,
);
const DASHBOARD_FILTER_KEYS = DASHBOARD_FILTER_COLUMNS.map(
  (column) => column.key,
);

interface ListProps {
  worksData?: GetDashboardWorksForm;
  isFetched: boolean;
  sortBy?: string;
  sortDirection?: string;
  searchField?: SearchFieldItem[];
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

const List = ({
  worksData,
  isFetched,
  sortBy,
  sortDirection,
  searchField,
  onSortChange,
  onColumnFiltersChange,
}: ListProps) => {
  const { canView } = useMenuPermission(5);
  const { canEdit: canEditApproval } = useMenuPermission(MENU_ID.approval);
  const { goToNavigation } = useGoToNavigation();
  const { confirmMarkEmergency, isEmergencyPending } =
    useApprovalEmergencyMarkAction();
  const syncedFilters = useMemo(
    () => fromSearchField(searchField),
    [searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(DASHBOARD_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const contents = worksData?.contents ?? [];

  const handleDetail = () => goToNavigation('work-process-status', {}, false);

  const handleSortColumn = (columnId: DashboardWorksListSortBy) => {
    const next = getNextDashboardWorksListSort(columnId, sortBy, sortDirection);
    onSortChange(next.sortBy, next.sortDirection);
  };

  const renderEmergencyCell = (row: GetDashboardWorksFormContents) => {
    if (row.isEmergency) {
      return <span className='status icon red2'>긴급</span>;
    }

    if (row.status === 'REQUEST' && canEditApproval && row.id != null) {
      return (
        <TotalBtn
          btnText='긴급 처리'
          className='line h-26px'
          onClick={() => confirmMarkEmergency(row.id)}
          disabled={isEmergencyPending}
        />
      );
    }

    return '-';
  };

  const renderValidationDatetimeCell = (validationDatetime?: string) => {
    const { relative, time } = formatValidationDatetimeMain(validationDatetime);
    if (relative === '-') return '-';

    return (
      <>
        {relative}
        {time && <span className='f-15px t-ab ml-4px'>{time}</span>}
      </>
    );
  };

  const renderRow = (row: GetDashboardWorksFormContents, index: number) => {
    const statusDisplay = getStatusDisplay(row.status);

    return (
      <tr key={row.id ?? index}>
        <td>
          {row.degree && (
            <div className={`badge ${getDegreeBadgeClass(row.degree)}`}>
              {row.degree}
            </div>
          )}
          {!row.degree && '-'}
        </td>
        <td>
          {row.status ? (
            <span className={statusDisplay.className}>
              {statusDisplay.label}
            </span>
          ) : (
            '-'
          )}
        </td>
        <td>{row.billOfLandingNumber ?? '-'}</td>
        <td className='t-left'>
          {row.reviewNeededCount === null || row.reviewNeededCount === undefined
            ? '-'
            : formatNumberComma(row.reviewNeededCount)}
        </td>
        <td className='t-center'>
          <div className='flex_center_center'>{renderEmergencyCell(row)}</div>
        </td>
        <td>{row.uploaderName ?? '-'}</td>
        <td>
          {row.riskScore === null || row.riskScore === undefined
            ? '-'
            : formatNumberComma(row.riskScore)}
        </td>
        <td>{renderValidationDatetimeCell(row.validationDatetime)}</td>
      </tr>
    );
  };

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>진행중인 업무</p>
        {canView && (
          <button type='button' className='detail_btn' onClick={handleDetail}>
            상세보기
          </button>
        )}
      </div>
      <div className='contents_sec_main pt-0px pb-8px'>
        <table className='my_table main_table'>
          <colgroup>
            <col style={{ width: '80px' }} />
          </colgroup>
          <thead>
            <tr>
              {DASHBOARD_WORKS_LIST_SORT_COLUMNS.map((column) => (
                <th
                  key={column.id}
                  className='pointer'
                  onClick={() => handleSortColumn(column.id)}
                >
                  {column.label}
                  <div
                    className={getDashboardWorksListSortClass(
                      column.id,
                      sortBy,
                      sortDirection,
                    )}
                  />
                </th>
              ))}
            </tr>
            <TableColumnFilterRow
              columns={DASHBOARD_FILTER_COLUMNS}
              values={draftFilters}
              onChange={setDraftFilter}
              onSearch={handleColumnSearch}
            />
          </thead>
          <tbody>
            {contents.length > 0
              ? contents.map(renderRow)
              : isFetched && (
                  <EmptyTr
                    colSpan={DASHBOARD_WORKS_LIST_SORT_COLUMNS.length}
                    msg='데이터 자료가 없습니다.'
                  />
                )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default List;
