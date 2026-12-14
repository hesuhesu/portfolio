import React from 'react';
import { Modal } from 'react-bootstrap';
import type { SurveySummary } from '../../../page/board/survey/interface';

type SurveyPickModalInnerProps = {
  items: SurveySummary[];
  onPickSurvey: (surveyId: number) => void;
  /** 취소 시 당일 스누즈 쿠키와 모달 닫기(SurveyPromptChecker에서 연결) */
  onDismiss: () => void;
};

/** 미참여 설문이 여러 건일 때 알림 목록과 유사한 선택 UI(취소 시 공지와 동일하게 당일 5시까지 스누즈) */
export const SurveyPickModalInner: React.FC<SurveyPickModalInnerProps> = ({
  items,
  onPickSurvey,
  onDismiss,
}) => {
  return (
    <>
      <Modal.Header closeButton={false}>
        <Modal.Title>설문조사 선택</Modal.Title>
      </Modal.Header>
      <Modal.Body className="pe-5px">
        <div className="alarms_wrap">
          <ul style={{ textAlign: items.length === 0 ? 'center' : 'left' }}>
            {items.map((item) => (
              <li
                key={item.surveyId}
                role="button"
                tabIndex={0}
                onClick={() => onPickSurvey(item.surveyId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPickSurvey(item.surveyId);
                  }
                }}
                style={{
                  background: '#eef6ff',
                  cursor: 'pointer',
                  height: 'fit-content',
                  padding: '10px',
                }}
              >
                <div className="alarm_lft">
                  <div className="line1">{item.title}</div>
                  <div className="line2">{item.surveyPeriod || '-'}</div>
                </div>
                <div className="alarm_right">
                  <button
                    type="button"
                    className="btn btn-default p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPickSurvey(item.surveyId);
                    }}
                  >
                    바로가기
                    <img
                      className="ms-10px"
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/icon_arrow_alarm.png'
                      }
                      alt=""
                    />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Modal.Body>
      <Modal.Footer className="justify-content-center gap-2">
        <button type="button" className="btn btn-light" onClick={onDismiss}>
          취소
        </button>
      </Modal.Footer>
    </>
  );
};
