import EmptyTr from '../../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  GetSurveyApiForm,
  GetSurveyForm,
  SurveySummary,
} from '../../interface';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  getSurvey,
  searchParams,
  setSearchParams,
}: {
  getSurvey: GetSurveyForm;
  searchParams: GetSurveyApiForm;
  setSearchParams: Dispatch<SetStateAction<GetSurveyApiForm>>;
}) => {
  const pageNo = searchParams.pageNo;
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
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

  const handleInput = (data: SurveySummary) => {
    if (data?.status === 0) {
      handleModal({
        isOpen: true,
        title: '설문 상태',
        contents: '현재 설문 상태가 대기중입니다.',
        type: 'error',
      });
      return;
    }
    // 설문은 종료(완료)됐으나 가맹 미참여 — 입력 화면 대신 안내
    if (data?.answeredYn === '미참여' && data?.status === 2) {
      handleModal({
        isOpen: true,
        title: '설문 참여',
        contents: '해당 설문은 종료되어 더 이상 참여할 수 없습니다.',
        type: 'error',
      });
      return;
    }
    if (data?.answeredYn === '미참여') {
      goToNavigation(`board/survey/input/${data?.surveyId}`, {}, false);
    } else if (data?.answeredYn === '참여') {
      goToNavigation(`board/survey/answer/${data?.surveyId}`, {}, false);
    }
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">설문 조사 목록</h3>
          <div className="table_stats">
            검색 결과 <span>{getSurvey?.totalCount}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: 'auto' }} />
                <col style={{ width: '260px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '180px' }} />
              </colgroup>
              <thead>
                <tr>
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
                </tr>
              </thead>
              <tbody>
                {getSurvey?.list?.length > 0 ? (
                  getSurvey?.list?.map((item, index) => (
                    <tr className="pointer" onClick={() => handleInput(item)}>
                      <td className="text-center">
                        {(pageNo - 1) * 10 + index + 1}
                      </td>
                      <td>{item.title}</td>
                      <td className="text-center">{item.surveyPeriod}</td>
                      <td className="text-center">
                        {item.answeredYn === '미참여' ? (
                          <span className="pill_status color-3">미참여</span>
                        ) : (
                          <span className="pill_status color-1">완료</span>
                        )}
                        {/* <span className="pill_status color-3">미참여</span> */}
                        {/* <span className="pill_status color-4">진행중</span> */}
                      </td>
                      <td className="text-center">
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
                      <td className="text-center">{item.createdDate}</td>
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
              <PaginationMain totalCount={getSurvey?.totalCount || 0} />
            </div>
            <div className="col-2 d-flex align-items-center justify-content-end">
              {/* <button
                className="btn btn-primary color-2 w-90px btn_md"
                onClick={handleRegister}
              >
                설문 등록
              </button>
              <button className="btn btn-danger w-90px btn_md ms-5px">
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
