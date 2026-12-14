import { useAtomValue } from 'jotai';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { formattedYMD } from '../../../../../common/utils/formatDay';
import {
  PostBoardNoticeListForm,
  PostBoardNoticeListApiForm,
} from '../../interface';
import { franchiseIdAtom, jwtInfo } from '../../../../../common/state';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import EmptyTr from '../../../../../common/component/EmptyTr';
import { useFormContext } from 'react-hook-form';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import { useGetBoardNoticeCreateAuth } from '../../hooks/useGetBoardNoticeCreateAuth';
import { labelForNoticeCategory } from '../../constants/noticeCategoryOptions';
import { labelForNoticeTargetBrand } from '../../constants/noticeTargetBrandOptions';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  postBoardNoticeList,
  searchParams,
  setSearchParams,
}: {
  postBoardNoticeList: PostBoardNoticeListForm;
  searchParams: PostBoardNoticeListApiForm;
  setSearchParams: Dispatch<SetStateAction<PostBoardNoticeListApiForm>>;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { goToNavigation } = useGoToNavigation();
  const { control } = useFormContext<PostBoardNoticeListApiForm>();
  const { data: canCreateNotice } = useGetBoardNoticeCreateAuth();

  const isHq = jwt?.role === '1';
  const showRegisterButton = isHq || canCreateNotice === true;

  // API 응답에서 반환된 pageNo, limit 사용 (가장 정확한 데이터)
  const pageNo = postBoardNoticeList?.pageNo || searchParams.pageNo || 1;
  const limit = postBoardNoticeList?.limit || searchParams.limit || 10;

  const handleDetail = (id: number) =>
    goToNavigation(`board/announcement/detail/${id}`, {}, false);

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

  const handleRegister = () => {
    if (isHq) {
      goToNavigation('board/announcement/register', {}, false);
      return;
    }
    const fid = franchiseId != null ? Number(franchiseId) : 0;
    goToNavigation(
      'board/announcement/register',
      { franchiseId: fid } as { franchiseId: number },
      false,
    );
  };

  return (
    <>
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">공지사항 목록</h3>

            <div className="flex-center-between my-15px">
              <div className="table_stats">
                검색 결과 <span>{postBoardNoticeList?.totalCount}</span>건
              </div>
              <InputSelectUc
                className="w-100px"
                control={control}
                name={'limit'}
              >
                <option value="10">10줄</option>
                <option value="30">30줄</option>
                <option value="50">50줄</option>
                <option value="100">100줄</option>
              </InputSelectUc>
            </div>

            <div className="table_scroll mb-25px">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '80px' }} />
                  <col />
                  <col style={{ width: '120px' }} />
                  <col style={{ width: '120px' }} />
                  <col style={{ width: '250px' }} />
                  <col style={{ width: '250px' }} />
                  {isHq && <col style={{ width: '250px' }} />}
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
                      label="구분"
                      sortKey="category"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="대상 가맹구분"
                      sortKey="targetBrand"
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
                    {isHq && (
                      <SortableTh
                        label="미확인/확인"
                        sortKey="unconfirmedCount"
                        activeSortBy={searchParams.sortBy}
                        activeSortDir={searchParams.sortDir}
                        onSort={handleColumnSort}
                      />
                    )}
                  </tr>
                </thead>
                <tbody>
                  {postBoardNoticeList?.boardDataList?.length > 0 ? (
                    postBoardNoticeList?.boardDataList?.map((item) => (
                      <tr
                        key={item.noticesId}
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleDetail(item.noticesId)}
                      >
                        <td className="text-center">{item.noticesId}</td>
                        <td>{item.title}</td>
                        <td className="text-center">
                          {labelForNoticeCategory(item.category)}
                        </td>
                        <td className="text-center">
                          {labelForNoticeTargetBrand(item.targetBrand)}
                        </td>
                        <td className="text-center">{item.authorName}</td>
                        <td className="text-center">
                          {formattedYMD(item.createdAt)}
                        </td>
                        {isHq && (
                          <td className="text-center">
                            {item.unconfirmedCount ?? 0}/
                            {item.confirmedCount ?? 0}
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
              <div className="col-4"></div>
              <div className="col-4">
                <PaginationMain
                  totalCount={postBoardNoticeList?.totalCount || 0}
                  limit={Number(limit)}
                />
              </div>
              <div className="col-4 d-flex align-items-center justify-content-end">
                {showRegisterButton && (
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
