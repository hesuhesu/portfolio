import { useAtomValue } from 'jotai';
import { useLocation } from 'react-router-dom';
import type { SurveyInputFromPromptLocationState } from '../../../../../common/component/survey/surveyPromptInputLocationState';
import { hasFromSurveyPromptSearch } from '../../../../../common/component/survey/surveyPromptQuery';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { jwtInfo } from '../../../../../common/state';
import {
  getDefaultHomePathForRole,
  getMobileDefaultHomePathForRole,
} from '../../../../../common/utils/routeAccess';
import { usePutSurveySurveyIdAnswer } from '../../hooks/usePutSurveySurveyIdAnswer';
import {
  GetSurveySurveyIdForm,
  PutSurveySurveyIdAnswerApiForm,
} from '../../interface';

function isMobileAppUserAgent(): boolean {
  return /Mobi|Android|iPhone|iPad|iPod/i.test(
    typeof navigator !== 'undefined' ? navigator.userAgent : '',
  );
}

const Footer = ({
  answeredYn,
  getSurveySurveyId,
  data,
  surveyId,
}: {
  answeredYn: string;
  getSurveySurveyId: GetSurveySurveyIdForm;
  data: PutSurveySurveyIdAnswerApiForm[];
  surveyId: number;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const location = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: putSurveySurveyIdAnswer } = usePutSurveySurveyIdAnswer();

  const fromSurveyPromptFlow =
    hasFromSurveyPromptSearch(location.search) ||
    Boolean(
      (location.state as SurveyInputFromPromptLocationState | null)
        ?.fromSurveyPromptModal,
    );

  const navigateCancelLeave = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      goToNavigation(-1, {}, false);
      return;
    }
    const role = String(jwt?.role ?? '');
    const franchiseIds = jwt?.franchiseIds;
    const homePath = isMobileAppUserAgent()
      ? getMobileDefaultHomePathForRole(role, franchiseIds)
      : getDefaultHomePathForRole(role, franchiseIds);
    goToNavigation(homePath, {}, true);
  };

  const navigateCancelLeaveFromPrompt = () => {
    const role = String(jwt?.role ?? '');
    const franchiseIds = jwt?.franchiseIds;
    const homePath = isMobileAppUserAgent()
      ? getMobileDefaultHomePathForRole(role, franchiseIds)
      : getDefaultHomePathForRole(role, franchiseIds);
    goToNavigation(homePath, {}, true);
  };

  const handleSubmit = () => {
    if (data.length < getSurveySurveyId?.questionList?.length) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '모든 질문에 답변해주세요.',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '설문 제출',
      contents: '설문을 제출하시겠습니까?',
      type: 'warning',
      callback: () => {
        putSurveySurveyIdAnswer({
          surveyId: surveyId,
          data: data,
          chainNextPendingAfterSubmit: fromSurveyPromptFlow,
        });
      },
    });
  };

  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '설문 입력 취소',
      contents:
        '작성 중인 답변은 저장되지 않습니다. 설문을 그만두고 나가시겠습니까?',
      type: 'warning',
      callback: () => {
        if (fromSurveyPromptFlow) {
          navigateCancelLeaveFromPrompt();
          return;
        }
        navigateCancelLeave();
      },
    });
  };
  return (
    <>
      <div className="d-flex align-items-center justify-content-end my-15px">
        {getSurveySurveyId?.status !== 2 && (
          <button
            className="btn btn-primary color-3 w-90px btn_md"
            onClick={handleSubmit}
          >
            제출
          </button>
        )}
        <button
          className="btn btn-light color-4 w-90px btn_md ms-5px"
          onClick={handleCancel}
        >
          취소
        </button>
      </div>
    </>
  );
};

export default Footer;
