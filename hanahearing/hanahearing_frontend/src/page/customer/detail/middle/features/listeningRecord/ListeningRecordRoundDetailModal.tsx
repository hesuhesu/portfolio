import { Modal } from 'react-bootstrap';
import { LoadingWrapper } from '../../../../../../common/wrapper/LoadingWrapper';
import useGetCustomerListeningRecordRoundDetail from '../../hooks/useGetCustomerListeningRecordRoundDetail';
import { CustomerListeningRecordRound } from '../../interface/listeningRecord';
import {
  formatListeningDate,
  formatListeningDateTime,
  getRoundWindowLabel,
  resolveListeningRecordFileUrl,
} from './listeningRecordUtils';
import './listening-record-round-detail-modal.css';

type Props = {
  round: CustomerListeningRecordRound;
  onClose: () => void;
};

type MetaItemProps = {
  label: string;
  value: string;
};

/** 메타 정보 칩 — 기록일·시간대·시작·완료 */
function MetaItem({ label, value }: MetaItemProps) {
  return (
    <div className="lr-round-detail-modal__meta-item">
      <span className="lr-round-detail-modal__meta-label">{label}</span>
      <span className="lr-round-detail-modal__meta-value">{value}</span>
    </div>
  );
}

type AudioBlockProps = {
  label: string;
  src: string;
};

/** EMA 녹음 파일 재생 */
function ListeningRecordAudioBlock({ label, src }: AudioBlockProps) {
  return (
    <div className="lr-round-detail-modal__audio-block">
      <div className="lr-round-detail-modal__audio-label">{label}</div>
      <audio
        controls
        preload="metadata"
        className="lr-round-detail-modal__audio"
      >
        <source src={src} />
        브라우저에서 음성을 재생할 수 없습니다.
      </audio>
    </div>
  );
}

/** 완료 회차 설문·자유기술 상세 모달 */
export default function ListeningRecordRoundDetailModal({
  round,
  onClose,
}: Props) {
  const { data, isLoading, isError } = useGetCustomerListeningRecordRoundDetail(
    round.emaRoundId,
  );

  const recordDate = data?.emaDate
    ? formatListeningDate(data.emaDate)
    : formatListeningDate(round.endAt);
  const surveyRecordSrc = resolveListeningRecordFileUrl(data?.recordUrl);
  const commentRecordSrc = resolveListeningRecordFileUrl(
    data?.commentRecordUrl,
  );
  const hasCommentText = !!data?.comment?.trim();
  const hasFreeCommentSection = hasCommentText || !!commentRecordSrc;

  return (
    <Modal
      show
      centered
      size="lg"
      onHide={onClose}
      dialogClassName="lr-round-detail-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <img
            src={`${process.env.PUBLIC_URL}/assets/icons/ico_hearing.svg`}
            alt=""
          />
          {round.label} 기록 상세
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <LoadingWrapper isLoading={isLoading}>
          {isError || !data ? (
            <div className="lr-round-detail-modal__empty">
              기록 상세를 불러오지 못했습니다.
            </div>
          ) : (
            <>
              <div className="lr-round-detail-modal__meta">
                <MetaItem label="기록일" value={recordDate} />
                <MetaItem label="시간대" value={getRoundWindowLabel(round)} />
                <MetaItem
                  label="시작"
                  value={formatListeningDateTime(round.startAt)}
                />
                <MetaItem
                  label="완료"
                  value={formatListeningDateTime(round.endAt)}
                />
              </div>

              {surveyRecordSrc ? (
                <div className="lr-round-detail-modal__record-card">
                  <div className="lr-round-detail-modal__section-title">
                    객관식 음성
                  </div>
                  <ListeningRecordAudioBlock
                    label="설문 구간 주변소음 녹음"
                    src={surveyRecordSrc}
                  />
                </div>
              ) : null}

              {data.answers.length === 0 ? (
                !surveyRecordSrc ? (
                  <div className="lr-round-detail-modal__empty">
                    응답 데이터가 없습니다.
                  </div>
                ) : null
              ) : (
                <>
                  <div className="lr-round-detail-modal__section-title">
                    설문 응답
                  </div>
                  <div className="lr-round-detail-modal__answers">
                    {data.answers.map((answer, index) => (
                      <div
                        key={answer.questionId}
                        className="lr-round-detail-modal__answer-card"
                      >
                        <div className="lr-round-detail-modal__question">
                          <span className="lr-round-detail-modal__q-num">
                            Q{index + 1}
                          </span>
                          <span>{answer.questionText}</span>
                        </div>
                        <div className="lr-round-detail-modal__answer-list">
                          {answer.selectedItems.map((item) => (
                            <span
                              key={item.itemId}
                              className="pill_status color-4 h-30px"
                            >
                              {item.text}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {surveyRecordSrc ? (
                <div className="lr-round-detail-modal__survey-audio">
                  <ListeningRecordAudioBlock
                    label="객관식 음성"
                    src={surveyRecordSrc}
                  />
                </div>
              ) : null}

              {hasFreeCommentSection ? (
                <div className="lr-round-detail-modal__comment">
                  <div className="lr-round-detail-modal__comment-title">
                    자유기술
                  </div>
                  {hasCommentText ? (
                    <p className="lr-round-detail-modal__comment-text">
                      {data.comment}
                    </p>
                  ) : null}
                  {commentRecordSrc ? (
                    <ListeningRecordAudioBlock
                      label="자유기술 음성"
                      src={commentRecordSrc}
                    />
                  ) : null}
                </div>
              ) : null}
            </>
          )}
        </LoadingWrapper>
      </Modal.Body>
    </Modal>
  );
}
