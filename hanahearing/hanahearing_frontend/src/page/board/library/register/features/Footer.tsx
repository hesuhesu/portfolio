import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { PostBoardResourceApiForm } from '../../interface';
import { useFormContext } from 'react-hook-form';

const Footer = ({
  onSubmit,
}: {
  onSubmit: (data: PostBoardResourceApiForm) => void;
}) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { handleSubmit } = useFormContext<PostBoardResourceApiForm>();

  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '자료실 등록 취소',
      contents: '자료실 등록을 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        goToNavigation('board/library/main', {}, false);
      },
    });
  };

  return (
    <>
      <div className="row mt-20px">
        <div className="col-12 d-flex align-items-center justify-content-end">
          <button
            className="btn btn-primary color-3 w-90px btn_md"
            onClick={handleSubmit(onSubmit)}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 w-90px btn_md ms-5px"
            onClick={handleCancel}
          >
            취소
          </button>
        </div>
      </div>
    </>
  );
};

export default Footer;
