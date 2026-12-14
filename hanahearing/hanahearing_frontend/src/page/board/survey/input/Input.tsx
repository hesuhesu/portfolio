import { useLocation, useParams } from 'react-router-dom';
import { useGetSurveySurveyId } from '../hooks/useGetSurveySurveyId';
import Header from './features/Header';
import QuestionList from './features/QuestionList';
import Footer from './features/Footer';
import { useEffect, useState } from 'react';
import { PutSurveySurveyIdAnswerApiForm } from '../interface';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';

const Input = () => {
  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();
  const { id } = useParams<{ id: string }>();
  const {
    data: getSurveySurveyId,
    isLoading,
    isFetching,
  } = useGetSurveySurveyId(Number(id));
  const [data, setData] = useState<PutSurveySurveyIdAnswerApiForm[]>([]);

  // useEffect(() => {
  //   if (getSurveySurveyId?.status !== 1) {
  //     goToNavigation('board/announcement', {}, true);
  //   }
  // }, [getSurveySurveyId]);

  return (
    <LoadingWrapper isLoading={isLoading || isFetching}>
      <h3 className="page_title mb-20px">설문지 입력</h3>

      <Header getSurveySurveyId={getSurveySurveyId} />
      <div className="flex-center-between my-15px h-40px">
        <div className="table_stats m-0">
          질문 <span>{getSurveySurveyId?.questionList?.length}</span>건
        </div>
        {/* <button className="btn btn-primary w-90px btn_md px-0">
          응답 결과
        </button> */}
      </div>

      <QuestionList
        getSurveySurveyId={getSurveySurveyId}
        setData={setData}
        surveyId={Number(id)}
      />

      <Footer
        getSurveySurveyId={getSurveySurveyId}
        answeredYn={location?.state?.answeredYn}
        data={data}
        surveyId={Number(id)}
      />
    </LoadingWrapper>
  );
};

export default Input;
