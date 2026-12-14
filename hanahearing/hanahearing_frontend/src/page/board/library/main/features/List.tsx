import { useAtomValue } from 'jotai';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { jwtInfo } from '../../../../../common/state';
import {
  formattedYMD,
  formattedYMDHMS,
} from '../../../../../common/utils/formatDay';
import EmptyTr from '../../../../../common/component/EmptyTr';
import {
  PostBoardResourceListApiForm,
  PostBoardResourceListForm,
} from '../../interface';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  postBoardResoureList,
  searchParams,
  setSearchParams,
}: {
  postBoardResoureList: PostBoardResourceListForm;
  searchParams: PostBoardResourceListApiForm;
  setSearchParams: Dispatch<SetStateAction<PostBoardResourceListApiForm>>;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();

  // API 응답에서 반환된 pageNo, limit 사용 (가장 정확한 데이터)
  const pageNo = postBoardResoureList?.pageNo || searchParams?.pageNo || 1;
  const limit = postBoardResoureList?.limit || searchParams?.limit || 10;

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

  const handleDetail = (id: number) =>
    goToNavigation(`board/library/detail/${id}`, {}, false);

  const handleRegister = () =>
    goToNavigation('board/library/register', {}, false);
  return (
    <>
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">자료실 목록</h3>

            <div className="table_stats">
              검색 결과 <span>{postBoardResoureList?.totalCount}</span>건
            </div>

            <div className="table_scroll mb-25px">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '80px' }} />
                  <col />
                  <col style={{ width: '250px' }} />
                  <col style={{ width: '250px' }} />
                  <col style={{ width: '250px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
                    <SortableTh
                      label="제목"
                      sortKey="title"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="작성자"
                      sortKey="authorName"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="작성일자"
                      sortKey="createdAt"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="조회수"
                      sortKey="viewCount"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                  </tr>
                </thead>
                <tbody>
                  {postBoardResoureList?.boardDataList?.length > 0 ? (
                    postBoardResoureList?.boardDataList?.map((item, index) => (
                      <tr
                        onClick={() => handleDetail(item.resourcesId)}
                        style={{ cursor: 'pointer' }}
                      >
                        <td className="text-center">
                          {(pageNo - 1) * limit + index + 1}
                        </td>
                        <td>{item.title}</td>
                        <td className="text-center">{item.authorName}</td>
                        <td className="text-center">
                          {formattedYMD(item.createdAt)}
                        </td>
                        <td className="text-center">{item.viewCount}</td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr />
                  )}
                </tbody>
              </table>
            </div>

            <div className="row mt-25px">
              <div className="col-4"></div>
              <div className="col-4">
                <PaginationMain
                  totalCount={postBoardResoureList?.totalCount || 0}
                  limit={Number(limit)}
                />
              </div>
              <div className="col-4 d-flex align-items-center justify-content-end">
                {jwt?.role === '1' && (
                  <button
                    className="btn btn-primary color-2 w-100px btn_md"
                    onClick={handleRegister}
                  >
                    게시글 등록
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
