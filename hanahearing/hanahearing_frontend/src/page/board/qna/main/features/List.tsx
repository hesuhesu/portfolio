import { useAtomValue } from 'jotai';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { formattedYMD } from '../../../../../common/utils/formatDay';
import { QnAListForm, QnAListApiForm } from '../../interface';
import { jwtInfo } from '../../../../../common/state';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import EmptyTr from '../../../../../common/component/EmptyTr';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  boardDataList,
  searchParams,
  setSearchParams,
}: {
  boardDataList: QnAListForm;
  searchParams: QnAListApiForm;
  setSearchParams: Dispatch<SetStateAction<QnAListApiForm>>;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();

  // API 응답에서 반환된 pageNo, limit 사용 (가장 정확한 데이터)
  const pageNo = boardDataList?.pageNo || searchParams.pageNo || 1;
  const limit = boardDataList?.limit || searchParams.limit || 10;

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

  const handleDetail = (id: number) => {
    goToNavigation(`board/qna/detail/${id}`, {}, false);
  };

  const handleRegister = () => goToNavigation('board/qna/register', {}, false);

  return (
    <>
      <div className="table_stats">
        검색 결과 <span>{boardDataList?.totalCount}</span>건
      </div>

      <div className="table_scroll mb-25px">
        <table className="table table-bordered my_table">
          <colgroup>
            <col style={{ width: '80px' }} />
            <col />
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
            </tr>
          </thead>
          <tbody>
            {boardDataList?.boardDataList?.length > 0 ? (
              boardDataList?.boardDataList?.map((item, index) => (
                <tr
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleDetail(item.inquiryId)}
                >
                  <td className="text-center">
                    {(pageNo - 1) * limit + index + 1}
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      {item.title}
                      {item.commentCount > 0 && (
                        <span className="td_txt_blue">
                          [{item.commentCount}]
                        </span>
                      )}
                      {item.commentCount == 0 && (
                        <span className="td_txt_red">N</span>
                      )}
                    </div>
                  </td>
                  <td className="text-center">{item.authorName}</td>
                  <td className="text-center">
                    {formattedYMD(item.createdAt)}
                  </td>
                </tr>
              ))
            ) : (
              <EmptyTr />
            )}
          </tbody>
        </table>
      </div>

      <div className="row mt-25px">
        <div className="col-2"></div>
        <div className="col-8">
          <PaginationMain
            totalCount={boardDataList?.totalCount || 0}
            limit={Number(limit)}
          />
        </div>
        {jwt?.role !== '1' && (
          <div className="col-2 flex-center-end">
            <button
              className="btn btn-primary color-2 w-100px btn_md px-0"
              onClick={handleRegister}
            >
              게시글 등록
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default List;
