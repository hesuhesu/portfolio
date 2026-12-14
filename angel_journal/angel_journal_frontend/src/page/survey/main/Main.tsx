import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import EditorView from '../../../common/components/editor/EditorView';
import QuillEditor from '../../../common/components/quill-editor/QuillEditor';
import { useModal } from '../../../common/hooks/useModal';
import { useGetSurvey } from '../../../hooks/survey/useGetSurvey';
import { usePostSurveyOidAnswer } from '../../../hooks/survey/usePostSurveyOidAnswer';
import {
  GetSurveyFormQuestionListQuestionList,
  GetSurveyFormQuestionListQuestionListOptionList,
  PostSurveyOidAnswerApiForm,
} from '../../../interface/survey';

const Main = () => {
  const { id } = useParams<{ id: string }>();
  const { handleModal } = useModal();
  const { data: getSurvey, isFetching } = useGetSurvey(String(id));

  const { register, handleSubmit, getValues, reset } =
    useForm<PostSurveyOidAnswerApiForm>({
      defaultValues: {
        answerList: [],
      },
    });

  const { mutate: postSurveyOidAnswer } = usePostSurveyOidAnswer();

  // survey 데이터가 로드되면 defaultValues 세팅
  useEffect(() => {
    if (getSurvey) {
      reset({
        answerList:
          getSurvey.questionList?.map(
            (q: GetSurveyFormQuestionListQuestionList) => ({
              surveyQuestionOid: q.oid,
              surveyQuestionOptionOid: q.optionList?.[0]?.oid ?? null,
              surveyAnswer: '',
            }),
          ) ?? [],
      });
    }
  }, [getSurvey, reset]);

  const onSubmit = () => {
    if (getValues()?.answerList?.length !== getSurvey?.questionList?.length) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '모든 질문에 답변해 주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '설문 제출',
      contents: '설문을 제출하시겠습니까?',
      type: 'select',
      callback: () => {
        postSurveyOidAnswer({
          oid: Number(getSurvey?.oid),
          answerList: getValues().answerList,
        });
      },
    });
  };

  const questionList = getSurvey?.questionList ?? [];

  const [showLoading, setShowLoading] = useState<boolean>(true);
  const [startFadeOut, setStartFadeOut] = useState<boolean>(false);

  useEffect(() => {
    if (isFetching) {
      setShowLoading(true);
      setStartFadeOut(false);
    } else {
      // 최소 1초 유지
      const timer = setTimeout(() => {
        setStartFadeOut(true); // fade-out 시작
        // fade-out 애니메이션이 600ms라고 가정하면
        setTimeout(() => setShowLoading(false), 600);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isFetching]);

  if (showLoading) {
    return (
      <div className={`survey-loading ${startFadeOut ? 'fade-out' : ''}`}>
        <div className='loading-box slide-down-bg'>
          <p className='loading-text ft-20px font-bold'>
            설문을 불러오는 중입니다. 잠시만 기다려 주세요.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='flex-column-center survey_question_block fade-in-6'>
      {/* <p className='mini_title mb-10px ft-20px'>내용</p> */}
      <span className='ft-40px font-bold mb-20px mt-10px'>
        {getSurvey?.title ? getSurvey.title : '제목 없음'}
      </span>
      <div className='survey_question_block mb-20px'>
        <EditorView content={getSurvey?.content ?? ''} />
      </div>
      <div className='w-100'>
        {questionList.map((question: any, qIdx: number) => {
          const answers = question.optionList ?? [];

          // 공통으로 surveyQuestionOid 저장
          // setValue(
          //   `answerList.${qIdx}.surveyQuestionOid`,
          //   question.surveyQuestionOid,
          // );

          return (
            <div className='survey_question_block mb-20px w-100' key={qIdx}>
              {/* 제목 */}
              <div className='survey_question_header'>
                <div className='survey_q_title_combined'>
                  <b className='survey_q_prefix'>Q{qIdx + 1}.&nbsp;</b>
                  <div className='survey_q_editor_wrap'>
                    <QuillEditor
                      noHeader={true}
                      value={question.content ?? ''}
                      className='survey_q_editor'
                    />
                  </div>
                </div>
              </div>

              {/* === 객관식 === */}
              {question.type === 0 && (
                <>
                  {/* <p className='mini_title mb-12px'>응답</p> */}
                  <div className='flex_col g-20px'>
                    {answers.map(
                      (
                        option: GetSurveyFormQuestionListQuestionListOptionList,
                        idx: number,
                      ) => (
                        <div className='radio_group' key={idx}>
                          <input
                            type='radio'
                            id={`q${qIdx}_op${idx}`}
                            value={option.oid}
                            {...register(
                              `answerList.${qIdx}.surveyQuestionOptionOid`,
                            )}
                            defaultChecked={
                              getValues(
                                `answerList.${qIdx}.surveyQuestionOptionOid`,
                              ) === option.oid
                            }
                          />
                          <label htmlFor={`q${qIdx}_op${idx}`}>
                            {option.content}
                          </label>
                        </div>
                      ),
                    )}
                  </div>
                </>
              )}

              {/* === 주관식 === */}
              {question.type === 1 && (
                <>
                  {/* <p className='mini_title mb-12px'>주관식 답변</p> */}
                  <input
                    type='text'
                    className='survey_line_input w-full'
                    placeholder='답변을 입력해주세요...'
                    {...register(`answerList.${qIdx}.surveyAnswer`, {
                      required: true,
                    })}
                  />
                  <div className='survey_gap_30' />
                </>
              )}
            </div>
          );
        })}

        <div className='flex-center mt-20px'>
          <TotalBtn
            btnText='설문 제출'
            className='color1 w-100px h-40px'
            type='submit'
            onClick={onSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default Main;
