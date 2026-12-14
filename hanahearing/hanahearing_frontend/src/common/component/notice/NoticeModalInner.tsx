import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../hooks/useModal';
import { useMarkNoticeAsRead } from '../../hooks/notice/useMarkNoticeAsRead';
import { useGetBoardNoticeNoticesId } from '../../../page/board/announcement/hooks/useGetBoardNoticeNoticesId';
import { NoticeAttachmentFiles } from './NoticeAttachmentFiles';
import EditorView from '../editor/EditorView';
import { NoticeCommentsUi } from './NoticeCommentsUi';
import { NoticeModalInnerProps, ReadStates } from './types';
import { formattedYMDHMS } from '../../utils/formatDay';

export const NoticeModalInner: React.FC<NoticeModalInnerProps> = ({
  notices,
  onComplete,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [readStates, setReadStates] = useState<ReadStates>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const { handleModal } = useModal();
  const { mutateAsync: markNoticeAsRead } = useMarkNoticeAsRead();

  const currentNotice = notices[currentIndex];
  const { data: noticeDetail } = useGetBoardNoticeNoticesId(
    currentNotice?.noticesId ?? 0,
  );
  const isCurrentRead = readStates[currentNotice?.noticesId] || false;
  const isLast = currentIndex === notices.length - 1;
  const isFirst = currentIndex === 0;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleConfirm = async () => {
    if (isProcessing || !currentNotice) return;

    // 이미 읽음 상태면 API 호출 없이 다음으로 이동 또는 모달 종료
    if (isCurrentRead) {
      if (isLast) {
        onComplete();
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
      return;
    }

    setIsProcessing(true);

    try {
      // 읽음 처리 API 호출
      await markNoticeAsRead(currentNotice.noticesId);

      // 읽음 상태 업데이트
      setReadStates((prev) => ({
        ...prev,
        [currentNotice.noticesId]: true,
      }));

      // 마지막이면 모달 종료, 아니면 다음으로 이동
      if (isLast) {
        onComplete();
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    } catch (error) {
      console.error('공지사항 읽음 처리 실패:', error);
      handleModal({
        isOpen: true,
        type: 'error',
        contents: '공지사항 읽음 처리에 실패했습니다.',
        depth: 2,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!currentNotice) {
    return null;
  }

  return (
    <>
      <Modal.Header>
        <Modal.Title>
          {currentNotice.title} ({currentIndex + 1}/{notices.length})
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        <p className="text-muted small mb-4">
          작성자: {currentNotice.authorName} | 작성일:{' '}
          {formattedYMDHMS(String(currentNotice.createdAt ?? ''))}
        </p>

        <div className="notice-content mb-4">
          <EditorView content={currentNotice.content} />
        </div>

        {noticeDetail && (
          <div className="table_scroll mt-20px mb-4">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>첨부파일</th>
                  <td colSpan={3}>
                    <div
                      className="d-flex gap-15px"
                      style={{ flexWrap: 'wrap' }}
                    >
                      <NoticeAttachmentFiles
                        files={noticeDetail.commonFilesList ?? []}
                        previewModalDepth={2}
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <NoticeCommentsUi noticeKey={currentNotice.noticesId} />
      </Modal.Body>

      <Modal.Footer className="border-top d-flex justify-content-between">
        <button
          className="btn btn-light"
          onClick={handlePrev}
          disabled={isFirst || isProcessing}
        >
          이전
        </button>

        <button
          className="btn btn-primary"
          onClick={handleConfirm}
          disabled={isProcessing}
        >
          {isProcessing
            ? '처리 중...'
            : isCurrentRead
              ? isLast
                ? '완료'
                : '다음'
              : isLast
                ? '완료'
                : '확인'}
        </button>
      </Modal.Footer>
    </>
  );
};
