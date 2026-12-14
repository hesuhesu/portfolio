import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { PostDrawerNoticeListForm } from '../interface';
import EmptyTr from '../../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import dayjs from 'dayjs';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

const List = ({
  postDrawerNoticeList,
}: {
  postDrawerNoticeList: PostDrawerNoticeListForm;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const handleMoreClick = () => {
    goToNavigation(`board/announcement/main`, {}, false);
  };
  const handleDetail = (id: number) =>
    goToNavigation(`board/announcement/detail/${id}`, {}, false);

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
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>제목</th>
                <th>작성자</th>
                <th>작성일자</th>
                <th>조회수</th>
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
                    <td className="text-center">{item.viewCount}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
          <div className="my-25px">
            <PaginationMain
              totalCount={postDrawerNoticeList?.totalCount || 0}
            />
          </div>
        </div>
      </div>
    </Offcanvas.Body>
  );
};

export default List;
