import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../../common/state';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { PutBoardNoticeApiForm } from '../../interface';
import { useFormContext } from 'react-hook-form';

type FooterProps = {
  id?: string;
  onSubmit: (data: PutBoardNoticeApiForm) => void;
};

const Footer = ({ id, onSubmit }: FooterProps) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { handleSubmit } = useFormContext<PutBoardNoticeApiForm>();
  const handleCancel = () =>
    handleModal({
      isOpen: true,
      title: '공지사항 수정 취소',
      contents: '공지사항 수정을 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        goToNavigation(`board/announcement/detail/${id}`, {}, true);
      },
    });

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
