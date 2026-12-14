import { useEffect, useState } from 'react';
import { FranchiseListForm } from '../../interface/main';
import UserDetail from './UserDetail';
import { useGetFranchiseFranchiseIdUsers } from '../hooks/useGetFranchiseFranchiseIdUsers';
import PaginationSub from '../../../../common/component/pagination/PaginationSub';
import { useModal } from '../../../../common/hooks/useModal';
import UserAddModal from '../../mod/UserAddModal';
import SortableTh from '../../../../common/component/table/SortableTh';
import {
  cycleListSortDir,
  ListSortDir,
} from '../../../../common/utils/listSort';

interface User {
  email: string;
  isDeleted: boolean;
  mainFlag: boolean;
  loginId: string;
  mobilePhone: string;
  name: string;
  registeredAt: string;
  role: string | number;
  userFranchiseList: UserFranchiseList[];
  userId: number;
}

interface UserFranchiseList {
  userFranchiseId: number;
  userId: number;
  franchiseId: number;
  centerName: string;
}

const Tab2 = ({
  centerName,
  selectFranchise,
  franchiseAllList,
}: {
  centerName: string | null;
  selectFranchise: number | null;
  franchiseAllList: FranchiseListForm[];
}) => {
  const [limit, setLimit] = useState<number>(10);
  const [pageNo, setPageNo] = useState<number>(1);
  const [isDeleted, setIsDeleted] = useState<boolean | null>(null);
  const [selectUser, setSelectUser] = useState<any | null>(null);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);
  const { data } = useGetFranchiseFranchiseIdUsers({
    selectFranchise,
    limit,
    pageNo,
    isDeleted,
    sortBy,
    sortDir,
  });
  const { handleModal } = useModal();

  const userList: User[] = data?.list ?? [];
  const totalCount = data?.totalCount ?? 0;

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
    setPageNo(1);
  };

  useEffect(() => {
    if (selectUser) {
      setSelectUser(null);
    }
  }, [selectFranchise, data]);
  useEffect(() => {
    setPageNo(1);
    setSortBy(null);
    setSortDir(null);
  }, [selectFranchise]);

  const getRoleName = (role: string | number) => {
    switch (String(role)) {
      case '1':
        return '본부관리자';
      case '2':
        return '가맹관리자';
      case '3':
        return '직원';
      case '4':
        return '제조사용';
      default:
        return '알 수 없음';
    }
  };

  const getStatus = (isDeleted: boolean) =>
    isDeleted === false ? (
      <span className="pill_status color-4">활성</span>
    ) : (
      <span className="pill_status color-3">비활성</span>
    );

  const getMain = (mainFlag: boolean) =>
    mainFlag ? <span className="pill_status color-4">대표</span> : '-';

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === 'true') {
      setIsDeleted(true);
    } else if (value === 'false') {
      setIsDeleted(false);
    } else {
      setIsDeleted(null);
    }
    setPageNo(1); // 필터 변경 시 첫 페이지로
  };

  //본부 직원 추가 모달(임시)
  const openUserAddModal = () => {
    handleModal({
      isOpen: true,
      type: '',
      modalSize: 'md',
      title: '본부 직원 추가',
      contents: <UserAddModal />,
      className: 'my_modal',
      closeAction: () => console.log('모달 닫힘'),
    });
  };

  return (
    <>
      <div className="branch_box">
        {selectFranchise === 0 ? '전체 직원 목록' : centerName}
      </div>
      <div className="card mycard">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between mb-20px">
            <h3 className="card_heading">직원 목록</h3>
            {selectFranchise === 9999 && (
              <button
                className="btn btn-light color-3 w-54px btn_xs"
                onClick={openUserAddModal}
              >
                추가
              </button>
            )}
          </div>
          <div className="flex-center-between mb-15px">
            <div className="table_stats mb-0">
              검색 결과 <span>{totalCount}</span>건
            </div>
            <select
              className="form-select w-135px"
              onChange={handleStatusChange}
              value={
                isDeleted === null
                  ? 'null'
                  : isDeleted === true
                    ? 'true'
                    : 'false'
              }
            >
              <option value="null">전체</option>
              <option value="false">활성</option>
              <option value="true">비활성</option>
            </select>
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '5%' }} />
                <col />
                <col style={{ width: '13%' }} />
                <col style={{ width: '16%' }} />
                <col style={{ width: '16%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '11%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <SortableTh
                    label="아이디"
                    sortKey="loginId"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="이름"
                    sortKey="name"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="핸드폰 번호"
                    sortKey="mobilePhone"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="직급"
                    sortKey="role"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="사용 여부"
                    sortKey="isDeleted"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="대표자 여부"
                    sortKey="mainFlag"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                </tr>
              </thead>
              <tbody>
                {userList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center">
                      검색 결과가 없습니다.
                    </td>
                  </tr>
                ) : (
                  userList.map((user, index) => (
                    <tr
                      key={user.userId}
                      onClick={() => setSelectUser(user)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="text-center">
                        {(pageNo - 1) * limit + index + 1}
                      </td>
                      <td className="text-center">{user.loginId}</td>
                      <td className="text-center">{user.name}</td>
                      <td className="text-center">{user.mobilePhone}</td>
                      <td className="text-center">{getRoleName(user.role)}</td>
                      <td className="text-center">
                        {getStatus(user.isDeleted)}
                      </td>
                      <td className="text-center">{getMain(user.mainFlag)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <PaginationSub
            totalCount={totalCount}
            currentPage={pageNo}
            onChangeCallback={setPageNo}
          />
        </div>
      </div>

      {selectUser !== null && (
        <UserDetail
          data={selectUser}
          franchiseAllList={franchiseAllList}
          selectFranchise={selectFranchise}
          pageNo={pageNo}
          isDeleted={isDeleted}
        />
      )}
    </>
  );
};

export default Tab2;
