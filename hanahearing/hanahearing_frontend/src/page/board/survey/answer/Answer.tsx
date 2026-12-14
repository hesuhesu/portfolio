import { useLocation, useParams } from 'react-router-dom';
import { useGetSurveySurveyId } from '../hooks/useGetSurveySurveyId';
import Header from './features/Header';
import Footer from './features/Footer';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../common/state';
import { useGetSurveySurveyIdAnswer } from '../hooks/useGetSurveySurveyIdAnswer';
import AnswerList from './features/AnswerList';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';

const Input = () => {
  const jwt = useAtomValue(jwtInfo);
  const { id } = useParams<{ id: string }>();
  const { data: getSurveySurveyId } = useGetSurveySurveyId(Number(id));
  const {
    data: getSurveySurveyIdAnswer,
    isLoading,
    isFetching,
  } = useGetSurveySurveyIdAnswer(Number(id), Number(jwt?.userId));

  return (
    <LoadingWrapper isLoading={isLoading || isFetching}>
      <h3 className="page_title mb-20px">설문지 사용자 응답</h3>

      <Header getSurveySurveyId={getSurveySurveyId} />
      <div className="flex-center-between my-15px h-40px">
        <div className="table_stats m-0">
          질문 <span>{getSurveySurveyId?.questionList?.length}</span>건
        </div>
        {/* <button className="btn btn-primary w-90px btn_md px-0">
          응답 결과
        </button> */}
      </div>

      <AnswerList
        getSurveySurveyId={getSurveySurveyId}
        getSurveySurveyIdAnswer={getSurveySurveyIdAnswer}
      />

      <Footer
        surveyId={Number(id)}
        getSurveySurveyId={getSurveySurveyId}
        getSurveySurveyIdAnswer={getSurveySurveyIdAnswer}
      />
    </LoadingWrapper>
  );
};

export default Input;
