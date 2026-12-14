import {
  Answer,
  GetSurveySurveyIdAggregationForm,
} from '../../interface/index';
import BarChartHorizontal from './BarChartHorizontal';
import { useModal } from '../../../../../common/hooks/useModal';
import SurveyOptionRespondentsModalInner from './SurveyOptionRespondentsModalInner';

/** 주관식 집계: textarea 첫 줄에 센터명-사용자명 */
function formatSubjectiveAnswerDisplay(answer: Answer): string {
  const prefix = [answer.centerName, answer.userName]
    .filter((s) => s != null && String(s).trim() !== '')
    .join('-');
  const body = answer.answerText ?? '';
  return prefix ? `${prefix}\n${body}` : body;
}

/** 객관식 계열 답변을 선택지 ID 기준으로 묶어 차트·클릭 조회에 사용 */
function buildSurveyOptionChartRows(
  answers: Answer[] | null,
): { label: string; surveyOptionId: number; count: number }[] {
  if (!answers?.length) return [];
  const map = new Map<number, { label: string; count: number }>();
  for (const a of answers) {
    const oid = a.surveyOptionId;
    if (oid == null || Number.isNaN(Number(oid))) continue;
    const label = (a.answerText ?? '').trim() || `옵션 ${oid}`;
    const prev = map.get(oid);
    if (prev) {
      map.set(oid, {
        label: prev.label || label,
        count: prev.count + 1,
      });
    } else {
      map.set(oid, { label, count: 1 });
    }
  }
  return Array.from(map.entries())
    .map(([surveyOptionId, v]) => ({
      surveyOptionId,
      label: v.label,
      count: v.count,
    }))
    .sort((a, b) => a.label.localeCompare(b.label, 'ko'));
}

const ResultList = ({
  surveyId: surveyIdProp,
  getSurveySurveyIdAggregation,
}: {
  surveyId: number;
  getSurveySurveyIdAggregation: GetSurveySurveyIdAggregationForm | undefined;
}) => {
  const { handleModal } = useModal();
  const surveyId =
    surveyIdProp > 0
      ? surveyIdProp
      : (getSurveySurveyIdAggregation?.surveyId ?? 0);

  const openOptionRespondentsModal = (
    surveyQuestionId: number,
    questionText: string,
    payload: { surveyOptionId: number; label: string },
  ) => {
    handleModal({
      isOpen: true,
      type: '',
      title: `${questionText} — ${payload.label}`,
      modalSize: 'md',
      className: 'my_modal',
      contents: (
        <SurveyOptionRespondentsModalInner
          surveyId={surveyId}
          surveyQuestionId={surveyQuestionId}
          surveyOptionId={payload.surveyOptionId}
        />
      ),
    });
  };

  return (
    <>
      {getSurveySurveyIdAggregation?.questionList?.map((item, idx) =>
        item.questionType === 'OBJECTIVE' ? (
          <div
            className="card mycard mb-20px"
            key={item.surveyQuestionId ?? idx}
          >
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <div className="table_stats m-0">
                응답{' '}
                <span>{item.answers !== null ? item.answers.length : 0}</span>건
              </div>
              <div className="survey_barchart_outer mt-20px">
                <BarChartHorizontal
                  optionRows={buildSurveyOptionChartRows(item.answers)}
                  onOptionClick={(payload) =>
                    openOptionRespondentsModal(
                      item.surveyQuestionId,
                      item.questionText,
                      payload,
                    )
                  }
                />
              </div>
            </div>
          </div>
        ) : item.questionType === 'MULTIPLE' ? (
          <div
            className="card mycard mb-20px"
            key={item.surveyQuestionId ?? idx}
          >
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <div className="table_stats m-0">
                응답{' '}
                <span>{item.answers !== null ? item.answers.length : 0}</span>건
              </div>
              <div className="survey_barchart_outer mt-20px">
                <BarChartHorizontal
                  optionRows={buildSurveyOptionChartRows(item.answers)}
                  onOptionClick={(payload) =>
                    openOptionRespondentsModal(
                      item.surveyQuestionId,
                      item.questionText,
                      payload,
                    )
                  }
                />
              </div>
            </div>
          </div>
        ) : item.questionType === 'DROPDOWN' ? (
          <div
            className="card mycard mb-20px"
            key={item.surveyQuestionId ?? idx}
          >
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <div className="table_stats m-0">
                응답{' '}
                <span>{item.answers !== null ? item.answers.length : 0}</span>건
              </div>
              <div className="survey_barchart_outer mt-20px">
                <BarChartHorizontal
                  optionRows={buildSurveyOptionChartRows(item.answers)}
                  onOptionClick={(payload) =>
                    openOptionRespondentsModal(
                      item.surveyQuestionId,
                      item.questionText,
                      payload,
                    )
                  }
                />
              </div>
            </div>
          </div>
        ) : item.questionType === 'SHORT_TEXT' ? (
          <div
            className="card mycard mb-20px"
            key={item.surveyQuestionId ?? idx}
          >
            <div className="card-body">
              <h3 className="card_heading2 mb-20px">{item.questionText}</h3>
              <div className="divider"></div>
              <div className="table_stats m-0">
                응답{' '}
                <span>{item.answers !== null ? item.answers.length : 0}</span>건
              </div>
              {item?.answers?.map((item2, i) => {
                return (
                  <textarea
                    key={i}
                    className="form-control grey_bg mt-20px custom-textarea"
                    rows={4}
                    value={formatSubjectiveAnswerDisplay(item2)}
                    readOnly
                  />
                );
              })}
            </div>
          </div>
        ) : item.questionType === 'LONG_TEXT' ? (
          <div
            className="card mycard mb-20px"
            key={item.surveyQuestionId ?? idx}
          >
            <div className="card-body">
              <h3 className="card_heading2 mb-20px">{item.questionText}</h3>
              <div className="divider"></div>
              <div className="table_stats m-0">
                응답{' '}
                <span>{item.answers !== null ? item.answers.length : 0}</span>건
              </div>
              {item?.answers?.map((item2, i) => {
                return (
                  <textarea
                    key={i}
                    className="form-control grey_bg mt-20px custom-textarea"
                    value={formatSubjectiveAnswerDisplay(item2)}
                    readOnly
                  />
                );
              })}
            </div>
          </div>
        ) : null,
      )}
    </>
  );
};

export default ResultList;
