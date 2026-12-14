import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

const Footer = ({ id }: { id: string | undefined }) => {
  const { goToNavigation } = useGoToNavigation();

  const handleModify = () => {
    goToNavigation(`board/survey/modify/${id}`, {}, false);
  };

  const handleCancel = () =>
    goToNavigation(`board/survey/management_hq`, {}, false);

  return (
    <>
      <div className="d-flex align-items-center justify-content-end my-15px">
        <button
          className="btn btn-primary w-90px btn_md px-0"
          onClick={handleModify}
        >
          수정하기
        </button>
        <button
          className="btn btn-light color-2 w-90px btn_md ms-5px px-0"
          onClick={handleCancel}
        >
          뒤로가기
        </button>
      </div>
    </>
  );
};

export default Footer;
