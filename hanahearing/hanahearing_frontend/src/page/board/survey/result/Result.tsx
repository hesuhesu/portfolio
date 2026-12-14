import { useParams } from 'react-router-dom';
import { useGetSurveySurveyId } from '../hooks/useGetSurveySurveyId';
import Header from './features/Header';
import ResultList from './features/ResultList';
import { useGetSurveySurveyIdAggregation } from '../hooks/useGetSurveySurveyIdAggregation';
import Footer from './features/Footer';
import SurveyFranchiseParticipation from './features/SurveyFranchiseParticipation';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../common/state';
import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';

const Result = () => {
  const jwt = useAtomValue(jwtInfo);
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const [authId, setAuthId] = useState<string>('');
  const { data: getSurveySurveyId } = useGetSurveySurveyId(Number(authId));
  const {
    data: getSurveySurveyIdAggregation,
    isLoading,
    isFetching,
  } = useGetSurveySurveyIdAggregation(Number(authId));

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

  return (
    <LoadingWrapper isLoading={isLoading || isFetching}>
      <h3 className="page_title mb-20px">설문지 응답 결과</h3>

      <Header getSurveySurveyId={getSurveySurveyId} />
      <ResultList
        surveyId={Number(authId)}
        getSurveySurveyIdAggregation={getSurveySurveyIdAggregation}
      />
      {jwt?.role === '1' && getSurveySurveyIdAggregation && (
        <SurveyFranchiseParticipation
          surveyData={getSurveySurveyIdAggregation}
        />
      )}
      <Footer id={id} />
    </LoadingWrapper>
  );
};

export default Result;
