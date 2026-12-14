import { useState } from 'react';
import dayjs from 'dayjs';
import { CustomerListeningRecordRound } from '../../interface/listeningRecord';
import ListeningRecordIconBadge from '../listeningRecord/ListeningRecordIconBadge';
import ListeningRecordRoundDetailModal from '../listeningRecord/ListeningRecordRoundDetailModal';
import {
  formatListeningDate,
  formatListeningDateTime,
  getRoundWindowLabel,
} from '../listeningRecord/listeningRecordUtils';
import './card-listening-record.css';

type ListeningRecordCard = CustomerListeningRecordRound & {
  emaRoundId: number;
  emaDate?: string | null;
  statusName?: string | null;
  hasSurveyAnswers?: boolean | null;
  hasComment?: boolean | null;
  hasRecordFile?: boolean | null;
  hasCommentRecordFile?: boolean | null;
};

type Props = {
  card: ListeningRecordCard;
};

type ContentFlagProps = {
  label: string;
  exists: boolean;
};

/** 객관식·자유기술 및 음성 파일 유무 */
function ContentFlag({ label, exists }: ContentFlagProps) {
  return (
    <div className="card-listening-record__flag-box">
      <span className="card-listening-record__flag-label">{label}</span>
      <span
        className={`card-listening-record__flag-badge ${
          exists
            ? 'card-listening-record__flag-badge--yes'
            : 'card-listening-record__flag-badge--no'
        }`}
      >
        {exists ? '있음' : '없음'}
      </span>
    </div>
  );
}

/** 고객 상세 중앙 청취기록 카드 — 읽기 전용, 상세 모달 */
export default function CardListeningRecord({ card }: Props) {
  const [showDetail, setShowDetail] = useState(false);
  const completedAt = formatListeningDateTime(card.endAt);
  const recordDate = formatListeningDate(card.emaDate ?? card.endAt);

  const round: CustomerListeningRecordRound = {
    emaRoundId: card.emaRoundId,
    dailySequence: card.dailySequence,
    label: card.label,
    startAt: card.startAt,
    endAt: card.endAt,
    status: card.status,
    statusName: card.statusName ?? '완료',
  };

  return (
    <>
      <div
        className="card mycard card-listening-record mt-20px"
        style={{ background: '#EEF6FF', borderColor: '#D6E8FF' }}
      >
        <div className="card-body">
          <div className="card mycard">
            <div className="card-body">
              <div className="resv_header">
                <div className="resv_info">
                  <ListeningRecordIconBadge />
                  <div>
                    <div className="line1 important-14px">
                      청취기록
                      <span>{card.label}</span>
                      <span className="green">{card.statusName ?? '완료'}</span>
                    </div>
                    <div className="line2 important-14px">
                      {recordDate}
                      <span className="mx-5px">·</span>
                      {getRoundWindowLabel(round)}
                    </div>
                  </div>
                </div>
                <div className="resv_date important-14px">
                  <span>완료일시</span>
                  {completedAt}
                </div>
              </div>

              <div className="resv_content">
                <div className="card-listening-record__flags mt-10px">
                  <ContentFlag
                    label="객관식"
                    exists={!!card.hasSurveyAnswers}
                  />
                  <ContentFlag
                    label="객관식 음성"
                    exists={!!card.hasRecordFile}
                  />
                  <ContentFlag label="자유기술" exists={!!card.hasComment} />
                  <ContentFlag
                    label="자유기술 음성"
                    exists={!!card.hasCommentRecordFile}
                  />
                </div>
              </div>

              <div className="resv_footer">
                <div className="info important-14px card-listening-record__footer-info">
                  앱 청취기록
                  {card.startAt && dayjs(card.startAt).isValid() ? (
                    <span title="시작일시">
                      {dayjs(card.startAt).format('YYYY-MM-DD HH:mm')}
                    </span>
                  ) : null}
                </div>
                <div className="flex-center-end">
                  <button
                    type="button"
                    className="btn btn-light color-2 w-90px btn_xs"
                    onClick={() => setShowDetail(true)}
                  >
                    상세보기
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDetail ? (
        <ListeningRecordRoundDetailModal
          round={round}
          onClose={() => setShowDetail(false)}
        />
      ) : null}
    </>
  );
}
