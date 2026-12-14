import { use } from 'react';
import { PostSurveyApiForm, SurveyQuestion } from '../../interface';
import { on } from 'events';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePostSurvey } from '../../hooks/usePostSurvey';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { usePutSurveySurveyId } from '../../hooks/usePutSurveySurveyId';

const Footer = ({
  questionList,
  postSurvey,
}: {
  questionList: SurveyQuestion[];
  postSurvey: PostSurveyApiForm;
}) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: putSurveySurveyId } = usePutSurveySurveyId();

  const handleRegister = () => {
    if (questionList.length === 0) {
      handleModal({
        isOpen: true,
        title: '설문지 수정 실패',
        contents: '설문지에 질문이 없습니다.',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '설문지 수정 확인',
      contents: '해당 설문지를 수정하시겠습니까?',
      type: 'warning',
      callback: () => {
        putSurveySurveyId({ ...postSurvey, questionList: questionList });
      },
    });
  };

  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '설문지 수정 취소',
      contents: '설문지 수정을 취소하겠습니까?',
      type: 'warning',
      callback: () => {
        goToNavigation(`board/survey/result/${postSurvey?.surveyId}`, {}, true);
      },
    });
  };

  return (
    <>
      <div className="d-flex align-items-center justify-content-end my-15px">
        <button
          className="btn btn-primary w-90px btn_md px-0"
          onClick={handleRegister}
        >
          설문 수정
        </button>
        <button
          className="btn btn-light color-2 w-90px btn_md ms-5px px-0"
          onClick={handleCancel}
        >
          취소
        </button>
      </div>
    </>
  );
};

export default Footer;
