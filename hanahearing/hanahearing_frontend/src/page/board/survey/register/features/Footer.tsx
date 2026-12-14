import { use } from 'react';
import { PostSurveyApiForm, SurveyQuestion } from '../../interface';
import { on } from 'events';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePostSurvey } from '../../hooks/usePostSurvey';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

const Footer = ({
  questionList,
  postSurvey,
}: {
  questionList: SurveyQuestion[];
  postSurvey: PostSurveyApiForm;
}) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: postSurveyHook } = usePostSurvey();

  const handleRegister = () => {
    if (questionList.length === 0) {
      handleModal({
        isOpen: true,
        title: '설문지 등록 실패',
        contents: '설문지에 질문이 없습니다.',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '설문지 등록 확인',
      contents: '해당 설문지를 등록하시겠습니까?',
      type: 'warning',
      callback: () => {
        console.log('설문 등록:', {
          ...postSurvey,
          questionList: questionList,
        });
        postSurveyHook({ ...postSurvey, questionList: questionList });
      },
    });
  };

  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '설문지 등록 취소',
      contents: '작성하던 설문지 등록을 취소하겠습니까?',
      type: 'warning',
      callback: () => {
        goToNavigation('board/survey/management_hq', {}, true);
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
          설문 등록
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
