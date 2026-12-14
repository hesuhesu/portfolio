import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useGetBoardNoticeNoticesId } from '../hooks/useGetBoardNoticeNoticesId';
import Table from './features/Table';
import Footer from './features/Footer';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';
import { NoticeCommentsUi } from '../../../../common/component/notice/NoticeCommentsUi';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

const Detail = () => {
  const { id } = useParams<{ id: string }>();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const lastErrorModalKey = useRef<string | null>(null);

  const {
    data: getBoardNoticeNoticesId,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetBoardNoticeNoticesId(Number(id));
  const noticesId = Number(id);
  const showComments = Number.isFinite(noticesId) && noticesId > 0;

  useEffect(() => {
    lastErrorModalKey.current = null;
  }, [id]);

  // 백엔드 NOT_FOUND / 직원 제외 등 → message를 모달로 안내 후 목록으로
  useEffect(() => {
    if (!isError || !error) return;
    const msg =
      error instanceof Error
        ? error.message
        : '공지사항을 불러오지 못했습니다.';
    const key = `${id}:${msg}`;
    if (lastErrorModalKey.current === key) return;
    lastErrorModalKey.current = key;
    handleModal({
      isOpen: true,
      title: '안내',
      contents: msg,
      type: 'error',
      closeAction: () => {
        goToNavigation('board/announcement/main', {}, false);
      },
    });
  }, [isError, error, id, handleModal, goToNavigation]);

  return (
    <LoadingWrapper isLoading={(isLoading || isFetching) && !isError}>
      <h3 className="page_title mb-20px">공지사항 조회</h3>
      {!isError && getBoardNoticeNoticesId ? (
        <div className="card mycard mb-20px">
          <div className="card-body">
            <div className="d-flex align-items-start justify-content-between">
              <h3 className="card_heading">게시물 상세 조회</h3>
            </div>
            <Table getBoardNoticeNoticesId={getBoardNoticeNoticesId} />
            {showComments && <NoticeCommentsUi noticeKey={noticesId} />}
            <Footer
              id={String(id)}
              authorId={getBoardNoticeNoticesId?.boardData?.authorId}
            />
          </div>
        </div>
      ) : null}
    </LoadingWrapper>
  );
};

export default Detail;
