import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { jwtInfo } from '../../../../../common/state';
import { GetSurveyApiForm, GetSurveyForm } from '../../interface';
import EmptyTr from '../../../../../common/component/EmptyTr';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  getSurvey,
  searchParams,
  setSearchParams,
  isLoading,
}: {
  getSurvey: GetSurveyForm | undefined;
  searchParams: GetSurveyApiForm;
  setSearchParams: Dispatch<SetStateAction<GetSurveyApiForm>>;
  isLoading?: boolean;
}) => {
  const pageNo = searchParams.pageNo;
  const { goToNavigation } = useGoToNavigation();
  const jwt = useAtomValue(jwtInfo);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // API 응답 데이터에서 가져옴 (응답에 포함된 pageNo 사용)
  const currentPageNo = getSurvey?.pageNo || pageNo || 1;
  const limit = getSurvey?.limit || 10;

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

  const handleResult = (num: number) => {
    goToNavigation(`board/survey/result/${num}`, {}, false);
  };
  const handleRegister = () =>
    goToNavigation('board/survey/register', {}, false);

  const handleDelete = () => {
    console.log('선택된 항목 삭제:', selectedIds);
    // 삭제 로직 구현
  };

  if (isLoading) {
    return (
      <div className="card mycard">
        <div className="card-body text-center py-5">
          <div>로딩 중...</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">설문 조사 목록</h3>
          <div className="table_stats">
            검색 결과 <span>{getSurvey?.totalCount ?? 0}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '80px' }} />
                <col />
                <col style={{ width: '400px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '200px' }} />
                {jwt?.role === '1' && <col style={{ width: '250px' }} />}
              </colgroup>
              <thead>
                <tr>
                  {/* <th className="text-center">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={handleSelectAll}
                    />
                  </th> */}
                  <th>No.</th>
                  <SortableTh
                    label="설문 이름"
                    sortKey="title"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="설문기간"
                    sortKey="startDate"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="설문 참여"
                    sortKey="answeredYn"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="상태"
                    sortKey="status"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="등록일"
                    sortKey="createdAt"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  {jwt?.role === '1' && <th>미조회/조회</th>}
                </tr>
              </thead>
              <tbody>
                {(getSurvey?.list?.length ?? 0) > 0 ? (
                  getSurvey?.list?.map((item, index) => (
                    <tr className="pointer">
                      {/* <td className="text-center">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedIds.includes(item.surveyId)}
                          onChange={() => handleSelectOne(item.surveyId)}
                        />
                      </td> */}
                      <td
                        className="text-center"
                        onClick={() => handleResult(item.surveyId)}
                      >
                        {(currentPageNo - 1) * limit + index + 1}
                      </td>
                      <td onClick={() => handleResult(item.surveyId)}>
                        {item.title}
                      </td>
                      <td
                        className="text-center"
                        onClick={() => handleResult(item.surveyId)}
                      >
                        {item.surveyPeriod}
                      </td>
                      <td
                        className="text-center"
                        onClick={() => handleResult(item.surveyId)}
                      >
                        {item.answeredYn === '미참여' ? (
                          <span className="pill_status color-3">미참여</span>
                        ) : (
                          <span className="pill_status color-1">완료</span>
                        )}
                        {/* <span className="pill_status color-3">미참여</span> */}
                        {/* <span className="pill_status color-4">진행중</span> */}
                      </td>
                      <td
                        className="text-center"
                        onClick={() => handleResult(item.surveyId)}
                      >
                        {item.status === 0 ? (
                          <span className="pill_status color-2">대기중</span>
                        ) : item.status === 1 ? (
                          <span className="pill_status color-4">진행중</span>
                        ) : (
                          item.status === 2 && (
                            <span className="pill_status color-1">완료</span>
                          )
                        )}
                        {/* <span className="pill_status color-2">종료</span> */}
                      </td>
                      <td
                        className="text-center"
                        onClick={() => handleResult(item.surveyId)}
                      >
                        {item.createdDate}
                      </td>
                      {jwt?.role === '1' && (
                        <td
                          className="text-center"
                          onClick={() => handleResult(item.surveyId)}
                        >
                          {item.notViewedCount ?? 0}/{item.viewedCount ?? 0}
                        </td>
                      )}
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
                totalCount={getSurvey?.totalCount || 0}
                limit={getSurvey?.limit || 10}
              />
            </div>
            <div className="col-2 d-flex align-items-center justify-content-end">
              <button
                className="btn btn-primary color-2 w-90px btn_md"
                onClick={handleRegister}
              >
                설문 등록
              </button>
              {/* <button
                className="btn btn-danger w-90px btn_md ms-5px"
                onClick={handleDelete}
              >
                삭제
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
