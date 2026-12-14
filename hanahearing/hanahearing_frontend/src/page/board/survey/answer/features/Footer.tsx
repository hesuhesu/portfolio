import { useLocation } from 'react-router-dom';
import { hasFromSurveyPromptSearch } from '../../../../../common/component/survey/surveyPromptQuery';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import {
  GetSurveySurveyIdAnswerForm,
  GetSurveySurveyIdForm,
} from '../../interface';

const Footer = ({
  surveyId,
  getSurveySurveyId,
  getSurveySurveyIdAnswer,
}: {
  surveyId: number;
  getSurveySurveyId: GetSurveySurveyIdForm;
  getSurveySurveyIdAnswer: GetSurveySurveyIdAnswerForm;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();
  const fromSurveyPromptFlow = hasFromSurveyPromptSearch(location.search);

  const handleModify = () =>
    goToNavigation(
      `board/survey/input/${surveyId}`,
      { state: getSurveySurveyIdAnswer },
      false,
    );

  // 조회 화면: 돌아가기 시 확인 모달 없이 바로 이동
  const handleCancel = () => {
    if (fromSurveyPromptFlow) {
      goToNavigation('board/survey/management', {}, true);
      return;
    }
    if (typeof window !== 'undefined' && window.history.length > 1) {
      goToNavigation(-1, {}, false);
      return;
    }
    goToNavigation('board/survey/management', {}, false);
  };

  return (
    <>
      <div className="d-flex align-items-center justify-content-end my-15px">
        {getSurveySurveyId?.status === 1 && (
          <button
            className="btn btn-primary w-90px btn_md px-0"
            onClick={handleModify}
          >
            수정
          </button>
        )}
        <button
          className="btn btn-light color-2 w-90px btn_md ms-5px px-0"
          onClick={handleCancel}
        >
          돌아가기
        </button>
      </div>
    </>
  );
};

export default Footer;
