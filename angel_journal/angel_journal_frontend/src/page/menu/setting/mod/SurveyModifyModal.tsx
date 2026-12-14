import { Tab, Tabs } from 'react-bootstrap';
import EditorView from '../../../../common/components/editor/EditorView';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useGetSurveyOidStatistic } from '../../../../hooks/survey/useGetSurveyOidStatistic';
import { GetSurveyListForm } from '../../../../interface/survey';
import QuillEditor from '../../../../publishing/common/components/editor/QuillEditor';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { showToastAtom } from '../../../../common/state';
import { useSetAtom } from 'jotai';

const SurveyModalModify = ({
  data,
  onClose,
}: {
  data: GetSurveyListForm;
  onClose: () => void;
}) => {
  const { data: getSurveyOidStatistic } = useGetSurveyOidStatistic(data.oid);

  const showToast = useSetAtom(showToastAtom);

  const surveyData = getSurveyOidStatistic?.[0];
  const questionList = surveyData?.surveyQuestionList ?? [];

  const handleSurvey = async () => {
    const url = `${import.meta.env.VITE_CLIENT_URL}/survey/${data.link}`;

    try {
      await navigator.clipboard.writeText(url);
      showToast({
        string: '링크가 클립보드에 복사되었습니다.',
        type: 0,
      });
    } catch (err) {
      console.error(err);
      showToast({
        string: '클립보드 복사에 실패하였습니다.',
        type: 1,
      });
    }
  };

  return (
    <ReusableModal
      isOpen={true}
      onClose={onClose}
      width='740px'
      className='gray_modal'
    >
      <ModalHeader
        title={`${surveyData?.surveyTitle ?? ''}`}
        onClose={onClose}
      />
      <div className='modal_body'>
        <Tabs defaultActiveKey='tab2' className='my_mini_tabs mb-20px max-228'>
          <Tab
            eventKey='tab2'
            title={`응답(${
              surveyData?.surveyQuestionList
                ? Math.max(
                    ...surveyData.surveyQuestionList.map(
                      (item: any) =>
                        item.surveyAnswerList
                          ?.map((ans: any) => ans.answerCount ?? 0)
                          .reduce((acc: number, cur: number) => acc + cur, 0),
                      0,
                    ),
                  )
                : 0
            })`}
          >
            {/* <p className='mini_title mb-10px ft-20px'>내용</p> */}
            <div className='survey_question_block mb-20px'>
              <EditorView content={data.content} />
            </div>
            <div className=''>
              {questionList.map((question: any, qIdx: number) => {
                const answers = question.surveyAnswerList ?? [];
                const total = answers.reduce(
                  (acc: number, cur: any) => acc + (cur.answerCount ?? 0),
                  0,
                );

                return (
                  <div className='survey_question_block mb-20px' key={qIdx}>
                    {/* === 질문 제목 === */}
                    <div className='survey_question_header'>
                      <div className='survey_q_title_combined'>
                        <b className='survey_q_prefix'>Q{qIdx + 1}.&nbsp;</b>

                        <div className='survey_q_editor_wrap'>
                          <QuillEditor
                            toolbarDisabled
                            value={question.surveyQuestionContent ?? ''}
                            className='survey_q_editor'
                          />
                        </div>
                      </div>
                    </div>

                    {/* === 객관식 === */}
                    {question.surveyQuestionType === 0 &&
                      !window.location.href.includes('setting') && (
                        <>
                          <p className='mini_title mb-12px'>응답</p>

                          <div className='text_editor_wrap mb-20px'>
                            <div className='flex_col g-20px'>
                              {answers.map((option: any, idx: number) => (
                                <div
                                  className='radio_group radio_result'
                                  key={idx}
                                >
                                  <input
                                    type='radio'
                                    id={`q${qIdx}_op${idx}`}
                                    name={`options_${question.surveyQuestionOid}`}
                                    value={
                                      option.surveyQuestionOptionContent ?? ''
                                    }
                                  />
                                  <label htmlFor={`q${qIdx}_op${idx}`}>
                                    {option.surveyQuestionOptionContent ?? ''}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                    {/* === 주관식 === */}
                    {question.surveyQuestionType === 1 &&
                      !window.location.href.includes('setting') && (
                        <>
                          <p className='mini_title mb-12px'>주관식 답변</p>
                          <input
                            type='text'
                            className='survey_line_input w-full'
                            placeholder='답변을 입력해주세요...'
                          />
                          <div className='survey_gap_30' /> {/* 여백 추가 */}
                        </>
                      )}

                    {/* === 결과 === */}
                    <p className='mini_title mb-12px'>결과</p>
                    <div className='text_editor_wrap'>
                      <ul className='survey_result_list'>
                        {answers.map((option: any, idx: number) => {
                          const percent = total
                            ? Math.round((option.answerCount / total) * 100)
                            : 0;

                          return (
                            <div className='survey_result_item' key={idx}>
                              <div className='survey_result_bar_wrap'>
                                <div
                                  className='survey_result_bar'
                                  style={{ width: `${percent}%` }}
                                />
                              </div>

                              <div className='survey_result_label'>
                                <b>{option.answerCount}명</b> ({percent}%) –{' '}
                                {option.surveyQuestionOptionContent
                                  ? option.surveyQuestionOptionContent
                                  : option.surveySubjectiveAnswerContent
                                    ? option.surveySubjectiveAnswerContent
                                    : '-'}
                              </div>
                            </div>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </Tab>
        </Tabs>
        <div className='flex_end g-8px'>
          <TotalBtn
            btnText='링크 복사'
            className='color1 w-120px h-46px'
            onClick={handleSurvey}
          />
        </div>
      </div>
    </ReusableModal>
  );
};

export default SurveyModalModify;
