import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../common/hooks/useModal';
import {
  GetUserPendingHqApiForm,
  GetUserPendingHqForm,
} from '../../interface/hq';
import { usePutUserStatus } from '../hooks/usePutUserStatus';
import { useState } from 'react';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

const statusMap: Record<string, string> = {
  P: '대기중',
  A: '승인',
  R: '거절됨',
};

const AccountRequestList = ({
  getUserPendingHq,
  searchParams,
  setSearchParams,
}: {
  getUserPendingHq: GetUserPendingHqForm;
  searchParams: GetUserPendingHqApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<any>>;
}) => {
  const { handleModal } = useModal();
  const { mutate: putUserStatus } = usePutUserStatus();
  const [selectUserList, setSelectUserList] = useState<number[]>([]);

  const handleSuccess = () => {
    // status : A
    if (selectUserList.length === 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '수락할 계정을 선택해주세요.',
        type: 'error',
      });
      return;
    }
    putUserStatus({
      userIdList: selectUserList,
      role: '2',
      status: 'A',
    });
    setSelectUserList([]);
  };

  const handleFail = () => {
    // status : R
    if (selectUserList.length === 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '거절할 계정을 선택해주세요.',
        type: 'error',
      });
      return;
    }
    console.log('거절 리스트 : ', selectUserList);
    putUserStatus({
      userIdList: selectUserList,
      role: '2',
      status: 'R',
    });
    setSelectUserList([]);
  };

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      sortKey,
    );
    setSearchParams((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: 1,
    }));
  };

  const toggleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allIds = getUserPendingHq?.userList?.map((user) => user.userId);
      setSelectUserList(allIds);
    } else {
      setSelectUserList([]);
    }
  };

  const toggleSelectUser = (userId: number) => {
    setSelectUserList((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">계정 요청 목록</h3>
        <div className="table_stats">
          검색 결과 <span>{getUserPendingHq?.totalCount}</span>건
        </div>
        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '305px' }} />
              <col style={{ width: '304px' }} />
              <col style={{ width: '304px' }} />
              <col style={{ width: '304px' }} />
              <col style={{ width: '304px' }} />
              <col style={{ width: '120px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    onChange={toggleSelectAll}
                    checked={
                      getUserPendingHq?.userList?.length > 0 &&
                      getUserPendingHq?.userList?.every((user) =>
                        selectUserList.includes(user.userId),
                      )
                    }
                  />
                </th>
                <SortableTh
                  label="아이디"
                  sortKey="loginId"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="이름"
                  sortKey="name"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="핸드폰번호"
                  sortKey="mobilePhone"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="직급"
                  sortKey="role"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="센터명"
                  sortKey="centerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="계정 상태"
                  sortKey="status"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
            <tbody>
              {getUserPendingHq?.userList?.length > 0 ? (
                getUserPendingHq?.userList?.map((user) => (
                  <tr
                    key={user.userId}
                    className={user.status === 'R' ? 'grey' : ''}
                  >
                    <td className="text-center">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={selectUserList.includes(user.userId)}
                        onChange={() => toggleSelectUser(user.userId)}
                      />
                    </td>
                    <td className="text-center">{user.loginId}</td>
                    <td className="text-center">{user.name}</td>
                    <td className="text-center">{user.mobilePhone}</td>
                    <td className="text-center">
                      {user.role === '1'
                        ? '본부'
                        : user.role === '2'
                          ? '가맹점주'
                          : user.role === '3'
                            ? '가맹점 직원'
                            : user.role === '4'
                              ? '제조사용'
                              : '-'}
                    </td>
                    <td className="text-center">{user.centerName}</td>
                    <td className="text-center">
                      {statusMap[user.status] || user.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">
                    데이터가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2"></div>
          <div className="col-8">
            <PaginationMain totalCount={getUserPendingHq?.totalCount || 0} />
          </div>
          <div className="col-2 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={handleSuccess}
            >
              수락
            </button>
            <button
              className="btn btn-danger w-90px btn_md ms-5px"
              onClick={handleFail}
            >
              거절
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountRequestList;
