import { useEffect, useState } from 'react';
import {
  GetSurveySurveyIdAnswerForm,
  GetSurveySurveyIdForm,
  SurveyAnswerItem,
} from '../../interface';

const AnswerList = ({
  getSurveySurveyId,
  getSurveySurveyIdAnswer,
}: {
  getSurveySurveyId: GetSurveySurveyIdForm;
  getSurveySurveyIdAnswer: GetSurveySurveyIdAnswerForm;
}) => {
  return (
    <>
      {getSurveySurveyId?.questionList?.map((item, index) => {
        const answer = getSurveySurveyIdAnswer?.[String(item.surveyQuestionId)];

        return item.questionType === '객관식' ? (
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <ul className="list_qtitles">
                {item.optionList.map((optionItem, index2) => {
                  const radioId = `question-${index}-option-${index2}`;
                  const isChecked =
                    answer?.optionIds?.includes(
                      Number(optionItem.surveyOptionId),
                    ) || false;

                  return (
                    <li key={optionItem.surveyOptionId}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name={`question-${index}`}
                          id={radioId}
                          checked={isChecked}
                          readOnly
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
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <ul className="list_qtitles">
                {item.optionList.map((optionItem, index2) => {
                  const checkboxId = `question-${index}-option-${index2}`;
                  const isChecked =
                    answer?.optionIds?.includes(
                      Number(optionItem.surveyOptionId),
                    ) || false;

                  return (
                    <li key={optionItem.surveyOptionId}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          name={`question-${index}`}
                          id={checkboxId}
                          checked={isChecked}
                          readOnly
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
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <h3 className="card_heading2">{item.questionText}</h3>
              <div className="divider"></div>
              <select
                className="form-select w-160px"
                disabled
                value={answer?.optionIds?.[0] || ''}
              >
                <option value="">선택하세요</option>
                {item.optionList.map((optionItem) => (
                  <option
                    key={optionItem.surveyOptionId}
                    value={Number(optionItem.surveyOptionId)}
                  >
                    {optionItem.optionText}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : item.questionType === '단답형' || item.questionType === '장문형' ? (
          <div className="card mycard mb-20px" key={item.surveyQuestionId}>
            <div className="card-body">
              <div className="flex-center-between mb-20px">
                <h3 className="card_heading2">{item.questionText}</h3>
              </div>
              <div className="divider"></div>
              <textarea
                className="form-control grey_bg custom-textarea"
                rows={4}
                value={answer?.answerText || ''}
                readOnly
              ></textarea>
            </div>
          </div>
        ) : null;
      })}
    </>
  );
};

export default AnswerList;
