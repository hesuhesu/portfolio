import { useEffect, useState } from 'react';
import {
  defaultPutSurveySurveyIdApiForm,
  PostSurveyApiForm,
  PutSurveySurveyIdApiForm,
  SurveyQuestion,
} from '../interface';
import Header from './features/Header';
import Footer from './features/Footer';
import { useParams } from 'react-router-dom';
import { useGetSurveySurveyId } from '../hooks/useGetSurveySurveyId';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';

type DescriptionFormValues = {
  description: string;
};

const Modify = () => {
  const jwt = useAtomValue(jwtInfo);
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const [authId, setAuthId] = useState<string>('');
  const { data: surveyData } = useGetSurveySurveyId(Number(authId));

  const [postSurvey, setPostSurvey] = useState<PutSurveySurveyIdApiForm>(
    defaultPutSurveySurveyIdApiForm,
  );
  const [questionList, setQuestionList] = useState<SurveyQuestion[]>([]);

  // React Hook Form for description field
  const {
    control: descriptionControl,
    watch: watchDescription,
    reset: resetDescription,
  } = useForm<DescriptionFormValues>({
    defaultValues: { description: '' },
  });

  // Sync description to postSurvey state
  useEffect(() => {
    const description = watchDescription('description');
    setPostSurvey((prev) => ({
      ...prev,
      description,
    }));
  }, [watchDescription('description')]);

  useEffect(() => {
    if (!jwt) return;
    if (jwt?.role !== '1') {
      handleModal({
        isOpen: true,
        title: '권한 이슈',
        contents: '해당 페이지에 접근할 권한이 없습니다.',
        type: 'error',
        closeAction() {
          goToNavigation('board/survey/management', {}, true);
        },
      });
      return;
    }
    setAuthId(id || '');
  }, [jwt]);

  useEffect(() => {
    if (surveyData) {
      setPostSurvey(surveyData);
      setQuestionList(updateQuestionOrder(surveyData.questionList || []));
      resetDescription({ description: surveyData.description ?? '' });
    }
  }, [surveyData, resetDescription]);

  const handleAddQuestion = () => {
    setQuestionList((prev) =>
      updateQuestionOrder([
        ...prev,
        {
          ...defaultPutSurveySurveyIdApiForm.questionList[0],
          optionList: [
            ...(defaultPutSurveySurveyIdApiForm.questionList[0].optionList ||
              []),
          ],
          surveyQuestionId: null,
        },
      ]),
    );
  };

  const updateQuestionOrder = (list: SurveyQuestion[]) => {
    return list.map((q, idx) => ({
      ...q,
      questionOrder: idx + 1, // 1부터 순차적으로
      optionList: updateOptionOrder(q.optionList || []),
    }));
  };

  const updateOptionOrder = (
    optionList: (typeof questionList)[0]['optionList'],
  ) => {
    if (!optionList) return [];
    return optionList.map((opt, idx) => ({
      ...opt,
      optionOrder: idx + 1, // 1부터 순차적으로
    }));
  };

  const handleDeleteQuestion = (index: number) => {
    const updatedList = [...questionList];
    updatedList.splice(index, 1);
    setQuestionList(updateQuestionOrder(updatedList));
  };

  return (
    <>
      {/* <ScrollButton /> */}
      <h3 className="page_title mb-20px">설문지 등록</h3>

      <Header
        postSurvey={postSurvey}
        setPostSurvey={setPostSurvey}
        descriptionControl={descriptionControl}
        watchDescription={watchDescription('description')}
      />
      <div className="d-flex align-items-center justify-content-end my-15px">
        <button
          className="btn btn-light color-3 w-80px btn_xs px-0"
          onClick={handleAddQuestion}
        >
          질문 추가
        </button>
      </div>

      {questionList.map((question, index) => (
        <div key={index} className="card mycard mb-20px">
          <div className="card-body">
            <div className="flex-center-between mb-20px">
              <input
                type="text"
                className="card_heading2 form-control-plaintext"
                style={{ padding: '0' }}
                placeholder={`질문 제목`}
                value={question.questionText}
                onChange={(e) => {
                  const updatedList = [...questionList];
                  updatedList[index].questionText = e.target.value;
                  setQuestionList(updatedList);
                }}
              />
              <select
                className="form-select w-160px"
                value={question.questionType}
                onChange={(e) => {
                  const updatedList = [...questionList];
                  updatedList[index].questionType = e.target.value;

                  // 단답형 또는 장문형을 선택하면 optionList를 빈 배열로 초기화
                  if (
                    e.target.value === '단답형' ||
                    e.target.value === '장문형'
                  ) {
                    updatedList[index].optionList = [];
                  }

                  setQuestionList(updatedList);
                }}
              >
                <option value={'객관식'}>객관식</option>
                <option value={'드롭다운'}>드롭다운</option>
                <option value={'체크박스'}>체크박스</option>
                <option value={'단답형'}>단답형</option>
                <option value={'장문형'}>장문형</option>
              </select>
              <button
                className="btn btn-default px-5px"
                onClick={() => {
                  handleDeleteQuestion(index);
                }}
              >
                <img
                  className="m-0"
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/icon_btn_del_file.svg'
                  }
                  alt=""
                />
              </button>
            </div>
            <div className="divider"></div>

            {['객관식', '드롭다운', '체크박스'].includes(
              question.questionType,
            ) && (
              <>
                <ul className="list_qtitles">
                  {question.optionList?.map((option, optIdx) => (
                    <li key={optIdx} className="input_qtitle px-5px">
                      <input
                        type="text"
                        className="form-control w-100"
                        value={option.optionText}
                        onChange={(e) => {
                          const updatedList = [...questionList];
                          updatedList[index].optionList[optIdx] = {
                            ...updatedList[index].optionList[optIdx],
                            optionText: e.target.value,
                          };
                          setQuestionList(updatedList);
                        }}
                      />
                      <button
                        className="btn btn-default p-0"
                        onClick={() => {
                          const updatedList = [...questionList];
                          updatedList[index].optionList.splice(optIdx, 1);
                          updatedList[index].optionList = updateOptionOrder(
                            updatedList[index].optionList,
                          );
                          setQuestionList(updatedList);
                        }}
                      >
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_btn_del_file.svg'
                          }
                          alt=""
                        />
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  className="btn btn-light color-3 btn_xs mt-20px"
                  onClick={() => {
                    const updatedList = [...questionList];
                    if (!updatedList[index].optionList) {
                      updatedList[index].optionList = [];
                    }
                    updatedList[index].optionList.push({
                      surveyOptionId: null,
                      surveyQuestionId: question.surveyQuestionId ?? null,
                      optionOrder: updatedList[index].optionList.length + 1,
                      optionText: '',
                    });
                    setQuestionList(updatedList);
                  }}
                >
                  옵션 추가
                </button>
              </>
            )}

            {['단답형', '장문형'].includes(question.questionType) && (
              <textarea
                className="form-control grey_bg custom-textarea"
                rows={4}
                placeholder="설문지 답변란"
                readOnly
              />
            )}
          </div>
        </div>
      ))}
      <Footer questionList={questionList} postSurvey={postSurvey} />
    </>
  );
};

export default Modify;
