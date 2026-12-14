import React from 'react';
import dayjs from 'dayjs';
import Offcanvas from 'react-bootstrap/Offcanvas';
import EmptyTr from '../../../../../common/component/EmptyTr';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import PaginationSub from '../../../pagination/PaginationSub';
import SortableTh from '../../../table/SortableTh';
import { cycleListSortDir } from '../../../../utils/listSort';
import {
  PostDrawerNoticeListApiForm,
  PostDrawerNoticeListForm,
} from '../interface';

const List = ({
  postDrawerNoticeList,
  searchParams,
  setSearchParams,
}: {
  postDrawerNoticeList: PostDrawerNoticeListForm;
  searchParams: PostDrawerNoticeListApiForm;
  setSearchParams: React.Dispatch<
    React.SetStateAction<PostDrawerNoticeListApiForm>
  >;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const handleMoreClick = () => {
    goToNavigation(`board/announcement/main`, {}, false);
  };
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

  return (
    <Offcanvas.Body>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">공지사항 목록</div>
          <div className="myaccordion_toolbar">
            <span
              className="sidebar_more_btn"
              style={{ cursor: 'pointer' }}
              onClick={handleMoreClick}
            >
              더보기
            </span>
          </div>
        </div>
        <div className="myaccordion_content light my_notices_sidebar">
          <table className="table table-bordered my_table mw-unset w-100">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '194px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '100px' }} />
              {/*<col />*/}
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
                {/*<th>조회수</th>*/}
              </tr>
            </thead>
            <tbody>
              {postDrawerNoticeList?.boardDataList?.length > 0 ? (
                postDrawerNoticeList?.boardDataList?.map((item, index) => (
                  <tr
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleDetail(item.noticesId)}
                  >
                    <td className="text-center">{item.noticesId}</td>
                    <td className="ellipsis">{item.title}</td>
                    <td className="text-center">{item.authorName}</td>
                    <td className="text-center">
                      {dayjs(item.createdAt).format('YYYY.MM.DD')}
                    </td>
                    {/*<td className="text-center">{item.viewCount}</td>*/}
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
          <div className="my-25px">
            <PaginationSub
              totalCount={postDrawerNoticeList?.totalCount || 0}
              currentPage={searchParams?.pageNo || 1}
              onChangeCallback={(pageNo: number) =>
                setSearchParams((prev) => ({ ...prev, pageNo }))
              }
            />
          </div>
        </div>
      </div>
    </Offcanvas.Body>
  );
};

export default List;
