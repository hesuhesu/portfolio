import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';
import ListeningRecordFreeCommentSummary from './ListeningRecordFreeCommentSummary';
import type { FreeCommentSummary } from '../listeningRecordFreeCommentState';
import {
  formatEmaTime,
  formatVisibleEmaSendTime,
} from '../utils/emaCalendar';

export type SummaryPreviewRow = {
  title: string;
  result: string;
};

const PREVIEW_ROWS: SummaryPreviewRow[] = [
  { title: '착용 여부', result: '잠시 미착용' },
  { title: '장소', result: '병원/관공서' },
  { title: '청취 활동', result: '1:1 대화' },
  { title: '소음', result: '조금 있음' },
  { title: '거슬리는 소리', result: '교통/기계소리' },
  { title: '기술소리', result: '2~4시간' },
  { title: '이해도', result: '대부분 들음 (61~80%)' },
  { title: '청취 어려움', result: '매우 어려움' },
  { title: '만족도', result: '😀 만족' },
  { title: '기분', result: '😀 좋음' },
  {
    title: '추가 기록',
    result: '병원 진료 대기실에서 안내방송이 잘 들렸어요.',
  },
];

export type ListeningRecordSummaryModalProps = {
  isOpen?: boolean;
  onClose?: () => void;
  dailySequence?: number;
  summaryRows?: SummaryPreviewRow[];
  freeComment?: FreeCommentSummary | null;
  sendTime?: string | null;
  startAt?: string | null;
  endAt?: string | null;
  referenceDate?: Date;
  isLoading?: boolean;
  errorMessage?: string | null;
};

/** 오늘의 기록 요약 모달 */
function ListeningRecordSummaryModal({
  isOpen = true,
  onClose,
  dailySequence = 1,
  summaryRows = PREVIEW_ROWS,
  freeComment = null,
  sendTime = '2026-01-01T12:07:00',
  startAt = '2026-01-01T12:07:00',
  endAt = '2026-01-01T09:15:00',
  referenceDate = new Date(),
  isLoading = false,
  errorMessage = null,
}: ListeningRecordSummaryModalProps) {
  return (
    <CommonModalPublish
      isOpen={isOpen}
      onClose={onClose}
      title={
        <b className="f-18px lh-140 flex_row_center g-9px">
          <div className="star_icon" aria-hidden="true" />
          오늘의 기록 요약
          <b className="t-grey3 f-16px lh-140">{dailySequence}차</b>
        </b>
      }
      className="maxw-328px"
      children={
        isLoading ? (
          <p className="f-14px lh-140 t-grey t-center">
            기록 요약을 불러오는 중...
          </p>
        ) : errorMessage ? (
          <p className="f-14px lh-140 t-grey t-center" role="alert">
            {errorMessage}
          </p>
        ) : (
          <ul className="line_list line_list--qa">
            {summaryRows.map((row, index) => (
              <li key={`${row.title}-${index}`}>
                <span className="line_title">Q. {row.title}</span>
                <span className="line_result">A. {row.result}</span>
              </li>
            ))}
            <ListeningRecordFreeCommentSummary
              freeComment={freeComment}
              qaFormat
            />
          </ul>
        )
      }
      footer={
        <div className="grey_wrap ptb-12px plr-16px">
          <div className="flex_center_center flex_wrap g-10px">
            <div className="dot_text skyblue">
              <span className="fw-500 f-14px lh-140">수신</span>
              <b className="f-14px lh-140">
                {formatVisibleEmaSendTime(sendTime, { referenceDate })}
              </b>
            </div>
            <div className="dot_text yellow">
              <span className="fw-500 f-14px lh-140">시작</span>
              <b className="f-14px lh-140">{formatEmaTime(startAt)}</b>
            </div>
            <div className="dot_text green">
              <span className="fw-500 f-14px lh-140">완료</span>
              <b className="f-14px lh-140">{formatEmaTime(endAt)}</b>
            </div>
          </div>
        </div>
      }
    />
  );
}

export default ListeningRecordSummaryModal;
