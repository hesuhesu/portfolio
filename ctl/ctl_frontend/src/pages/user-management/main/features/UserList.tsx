import { useMemo } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import { useModal } from '../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { fromSearchField } from '../../../../common/utils/searchField';
import AddUserModal from '../mod/AddUserModal';
import {
  GetMemberApiForm,
  GetMemberExportApiForm,
  GetMemberForm,
  GetMemberFormContents,
} from '../../../../interfaces/사용자관리';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import {
  MEMBER_STATUS_TABS,
  resolveMemberStatusTabId,
} from '../hooks/memberStatusTab';
import {
  getMemberListSortClass,
  getNextMemberListSort,
  MEMBER_LIST_SORT_COLUMNS,
  MemberListSortBy,
} from '../hooks/userListSort';
import { useGetMemberExport } from '../../../../hooks/사용자관리/useGetMemberExport';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import { formatNumberComma } from '../../../../common/utils/format';

const MEMBER_FILTER_COLUMNS = buildTableFilterColumns(MEMBER_LIST_SORT_COLUMNS);
const MEMBER_FILTER_KEYS = MEMBER_FILTER_COLUMNS.map((column) => column.key);

interface UserListProps {
  selectUser: GetMemberFormContents | null;
  setSelectUser: React.Dispatch<
    React.SetStateAction<GetMemberFormContents | null>
  >;
  getMember: GetMemberForm;
  searchParams: GetMemberApiForm;
  status: string;
  onStatusTabChange: (status: string) => void;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

/** export API — 빈 문자열 파라미터 제외 */
const buildMemberExportParams = (
  searchParams: GetMemberApiForm,
): GetMemberExportApiForm => {
  const params: GetMemberExportApiForm = {};

  if (searchParams.status) {
    params.status = searchParams.status;
  }
  if (searchParams.searchKeyword) {
    params.searchKeyword = searchParams.searchKeyword;
  }
  if (searchParams.positionId) {
    params.positionId = searchParams.positionId;
  }
  if (searchParams.sortBy) {
    params.sortBy = searchParams.sortBy;
  }
  if (searchParams.sortDirection) {
    params.sortDirection = searchParams.sortDirection;
  }

  return params;
};

const UserList = ({
  selectUser,
  setSelectUser,
  getMember,
  searchParams,
  status,
  onStatusTabChange,
  onSortChange,
  onColumnFiltersChange,
}: UserListProps) => {
  const { canEdit } = useMenuPermission(7);
  const { handleModal } = useModal();
  const { mutate: exportMemberList, isPending: isExportPending } =
    useGetMemberExport(1);
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(MEMBER_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const activeTabId = resolveMemberStatusTabId(status);

  const handleSortColumn = (columnId: MemberListSortBy) => {
    const next = getNextMemberListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleExport = () => {
    exportMemberList(buildMemberExportParams(searchParams));
  };

  const handleAddUser = () => {
    handleModal({
      isOpen: true,
      title: '사용자 추가',
      contents: <AddUserModal depth={1} />,
      depth: 1,
      type: '',
    });
  };

  const listPage = Number(getMember?.page ?? searchParams.page ?? 1);
  const listSize = Number(getMember?.size ?? searchParams.size ?? 10);

  return (
    <>
      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>사용자 목록</p>
          <div className='flex_row_center g-10px'>
            <TotalBtn
              btnText='내보내기'
              className='line upload plr-12px'
              onClick={handleExport}
              disabled={isExportPending}
            />
            {canEdit && (
              <TotalBtn
                btnText='+ 사용자 추가'
                className='color1'
                onClick={handleAddUser}
              />
            )}
          </div>
        </div>
        <div className='contents_sec_main plr-0px pt-15px'>
          <div className='menu_tab_btn_wrap mb-20px'>
            {MEMBER_STATUS_TABS.map((tab) => (
              <button
                key={tab.id}
                type='button'
                className={`tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => onStatusTabChange(tab.status)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className='plr-20px'>
            <div className='search_result mb-20px'>
              검색 결과 <b>{formatNumberComma(getMember?.totalCount ?? 0)}</b>건
            </div>
            <div className='table_wrap table_border mb-20px'>
              <table className='my_table'>
                <colgroup>
                  <col style={{ width: '60px' }} />
                  <col style={{ width: '24%' }} />
                  <col style={{ width: '30%' }} />
                  <col style={{ width: '16%' }} />
                  <col style={{ width: '21%' }} />
                </colgroup>
                <thead>
                  <tr>
                    {MEMBER_LIST_SORT_COLUMNS.map((column) => (
                      <th
                        key={column.id}
                        className='pointer'
                        onClick={() => handleSortColumn(column.id)}
                      >
                        {column.label}
                        <div
                          className={getMemberListSortClass(
                            column.id,
                            searchParams.sortBy,
                            searchParams.sortDirection,
                          )}
                        />
                      </th>
                    ))}
                  </tr>
                  <TableColumnFilterRow
                    columns={MEMBER_FILTER_COLUMNS}
                    values={draftFilters}
                    onChange={setDraftFilter}
                    onSearch={handleColumnSearch}
                  />
                </thead>
                <tbody>
                  {getMember?.contents && getMember?.contents?.length > 0 ? (
                    getMember?.contents?.map((member, i) => (
                      <tr
                        key={member.id ?? i}
                        className={`pointer ${selectUser?.id === member.id ? 'active' : ''}`}
                        onClick={() => setSelectUser(member)}
                      >
                        <td>
                          {getTableRowNumber({
                            index: i,
                            page: listPage,
                            pageSize: listSize,
                            totalCount: getMember?.totalCount ?? 0,
                            sortBy: searchParams.sortBy,
                            sortDirection: searchParams.sortDirection,
                          })}
                        </td>
                        <td className='t-left'>{member.loginId ?? '-'}</td>
                        <td className='t-left'>
                          {member.name ?? '-'} · {member.department ?? '-'}
                        </td>
                        <td>{member.position ?? '-'}</td>
                        <td>
                          {member.status?.toUpperCase() === 'ACTIVE' && (
                            <span className='status dot green'>활성</span>
                          )}
                          {member.status?.toUpperCase() === 'IDLE' && (
                            <span className='status dot orange'>유휴</span>
                          )}
                          {member.status?.toUpperCase() === 'LOCKED' && (
                            <span className='status dot red2'>잠김</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={5} />
                  )}
                </tbody>
              </table>
            </div>
            <div className='contents_bottom_wrap'>
              <PaginationMain
                totalCount={getMember?.totalCount ?? 0}
                limit={listSize}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UserList;
