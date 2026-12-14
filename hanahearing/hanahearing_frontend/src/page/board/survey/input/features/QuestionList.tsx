import { useAtomValue } from 'jotai';
import {
  GetSurveySurveyIdForm,
  PutSurveySurveyIdAnswerApiForm,
} from '../../interface';
import { jwtInfo } from '../../../../../common/state';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const QuestionList = ({
  getSurveySurveyId,
  setData,
  surveyId,
}: {
  getSurveySurveyId: GetSurveySurveyIdForm;
  setData: React.Dispatch<
    React.SetStateAction<PutSurveySurveyIdAnswerApiForm[]>
  >;
  surveyId: number;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const location = useLocation();
  const initialAnswers = location.state?.state;

  // 로컬에서도 상태 관리
  const [localData, setLocalData] = useState<PutSurveySurveyIdAnswerApiForm[]>(
    [],
  );

  // 최초 세팅
  useEffect(() => {
    if (initialAnswers) {
      const formatted = Object.values(initialAnswers).flatMap((item: any) => {
        if (item.optionIds?.length) {
          return item.optionIds.map((optId: number) => ({
            surveyAnswerId: null,
            surveyId,
            surveyQuestionId: item.surveyQuestionId,
            surveyOptionId: optId,
            answerText: item.answerText ?? '',
            userId: Number(jwt?.userId),
            createdAt: new Date().toISOString(),
          }));
        }
        return [
          {
            surveyAnswerId: null,
            surveyId,
            surveyQuestionId: item.surveyQuestionId,
            surveyOptionId: null,
            answerText: item.answerText ?? '',
            userId: Number(jwt?.userId),
            createdAt: new Date().toISOString(),
          },
        ];
      });
      setLocalData(formatted);
      setData(formatted);
    }
  }, [initialAnswers, jwt, setData, surveyId]);

  // 공통적으로 localData + setData 모두 갱신
  const updateData = (
    updater: (
      prev: PutSurveySurveyIdAnswerApiForm[],
    ) => PutSurveySurveyIdAnswerApiForm[],
  ) => {
    setLocalData((prev) => {
      const next = updater(prev);
      setData(next);
      return next;
    });
  };

  // 라디오
  const handleRadioChange = (
    questionId: number | null,
    optionId: number | null,
    text: string,
  ) => {
    updateData((prev) => {
      const filtered = prev.filter(
        (item) => item.surveyQuestionId !== questionId,
      );
      return [
        ...filtered,
        {
          surveyAnswerId: null,
          surveyId,
          surveyQuestionId: questionId,
          surveyOptionId: optionId,
          answerText: text,
          userId: Number(jwt?.userId),
          createdAt: new Date().toISOString(),
        },
      ];
    });
  };

  // 체크박스
  const handleCheckboxChange = (
    checked: boolean,
    questionId: number | null,
    optionId: number | null,
    text: string,
  ) => {
    updateData((prev) => {
      if (checked) {
        return [
          ...prev,
          {
            surveyAnswerId: null,
            surveyId,
            surveyQuestionId: questionId,
            surveyOptionId: optionId,
            answerText: text,
            userId: Number(jwt?.userId),
            createdAt: new Date().toISOString(),
          },
        ];
      } else {
        return prev.filter(
          (item) =>
            !(
              item.surveyQuestionId === questionId &&
              item.surveyOptionId === optionId
            ),
        );
      }
    });
  };

  // 드롭다운
  const handleSelectChange = (
    questionId: number | null,
    optionId: number | null,
    text: string,
  ) => {
    updateData((prev) => {
      const filtered = prev.filter(
        (item) => item.surveyQuestionId !== questionId,
      );
      return [
        ...filtered,
        {
          surveyAnswerId: null,
          surveyId,
          surveyQuestionId: questionId,
          surveyOptionId: optionId,
          answerText: text,
          userId: Number(jwt?.userId),
          createdAt: new Date().toISOString(),
        },
      ];
    });
  };

  // 텍스트
  const handleTextChange = (questionId: number | null, text: string) => {
    updateData((prev) => {
      const existing = prev.find(
        (item) => item.surveyQuestionId === questionId,
      );
      if (existing) {
        return prev.map((item) =>
          item.surveyQuestionId === questionId
            ? { ...item, answerText: text }
            : item,
        );
      } else {
        return [
          ...prev,
          {
            surveyAnswerId: null,
            surveyId,
            surveyQuestionId: questionId,
            surveyOptionId: null,
            answerText: text,
            userId: Number(jwt?.userId),
            createdAt: new Date().toISOString(),
          },
        ];
      }
    });
  };

  // 특정 질문의 현재 답변
  const getAnswer = (questionId: number) =>
    localData.filter((a) => a.surveyQuestionId === questionId);

  return (
    <>
      {getSurveySurveyId?.questionList?.map((item, index) => {
        const existingAnswers = getAnswer(Number(item.surveyQuestionId));

        return item.questionType === '객관식' ? (
          // 라디오
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <ul className="list_qtitles">
                {item.optionList.map((optionItem, index2) => {
                  const radioId = `question-${index}-option-${index2}`;
                  return (
                    <li key={optionItem.surveyOptionId}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name={`question-${index}`}
                          id={radioId}
                          checked={
                            existingAnswers[0]?.surveyOptionId ===
                            optionItem.surveyOptionId
                          }
                          onChange={() =>
                            handleRadioChange(
                              item.surveyQuestionId,
                              optionItem.surveyOptionId,
                              optionItem.optionText,
                            )
                          }
                        />
                        <label className="form-check-label" htmlFor={radioId}>
                          {optionItem.optionText}
                        </label>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : item.questionType === '체크박스' ? (
          // 체크박스
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <ul className="list_qtitles">
                {item.optionList.map((optionItem, index2) => {
                  const checkboxId = `question-${index}-option-${index2}`;
                  return (
                    <li key={optionItem.surveyOptionId}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          name={`question-${index}`}
                          id={checkboxId}
                          checked={existingAnswers.some(
                            (a) =>
                              a.surveyOptionId === optionItem.surveyOptionId,
                          )}
                          onChange={(e) =>
                            handleCheckboxChange(
                              e.target.checked,
                              item.surveyQuestionId,
                              optionItem.surveyOptionId,
                              optionItem.optionText,
                            )
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor={checkboxId}
                        >
                          {optionItem.optionText}
                        </label>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : item.questionType === '드롭다운' ? (
          // 드롭다운
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <select
                className="form-select w-160px pointer"
                value={existingAnswers[0]?.surveyOptionId ?? ''}
                onChange={(e) => {
                  const selectedId = Number(e.target.value);
                  const selectedOption = item.optionList.find(
                    (opt) => opt.surveyOptionId === selectedId,
                  );
                  handleSelectChange(
                    item.surveyQuestionId,
                    selectedId,
                    selectedOption?.optionText ?? '',
                  );
                }}
              >
                <option value="" disabled>
                  선택하세요
                </option>
                {item.optionList.map((optionItem) => (
                  <option
                    key={optionItem.surveyOptionId}
                    value={optionItem.surveyOptionId || undefined}
                  >
                    {optionItem.optionText}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : item.questionType === '단답형' || item.questionType === '장문형' ? (
          // 텍스트
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <textarea
                className="form-control grey_bg custom-textarea"
                rows={4}
                value={existingAnswers[0]?.answerText ?? ''}
                onChange={(e) =>
                  handleTextChange(item.surveyQuestionId, e.target.value)
                }
              />
            </div>
          </div>
        ) : (
          ''
        );
      })}
    </>
  );
};

export default QuestionList;
