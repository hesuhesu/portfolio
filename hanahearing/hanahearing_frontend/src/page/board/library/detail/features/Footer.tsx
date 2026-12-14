import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../../common/state';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useDeleteBoardResourceResourcesId } from '../../hooks/useDeleteBoardResourceResourcesId';
import { useModal } from '../../../../../common/hooks/useModal';

const Footer = ({ id }: { id: string }) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: deleteBoardResourceResourcesId } =
    useDeleteBoardResourceResourcesId();

  const handleGoToList = () => goToNavigation('board/library/main', {}, false);
  const handleModify = () =>
    goToNavigation(`board/library/modify/${id}`, {}, false);
  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: '게시물 삭제',
      contents: '해당 자료실 게시물을 삭제하겠습니까?',
      type: 'warning',
      callback: () => {
        deleteBoardResourceResourcesId(Number(id), {
          onSuccess: () => {
            // goToNavigation('board/announcement/main', {}, false);
            handleModal({
              isOpen: true,
              title: '삭제 성공',
              contents: '자료실 게시물 삭제가 완료되었습니다.',
              type: 'confirm',
              closeAction: () => {
                goToNavigation('board/library/main', {}, false);
              },
            });
            return;
          },
        });
      },
    });
  };
  return (
    <>
      <div className="row mt-20px">
        <div className="col-md-6 col-12">
          <button
            className="btn btn-light btn_md w-90px"
            onClick={handleGoToList}
          >
            목록
          </button>
        </div>
        <div className="col-md-6 col-12 d-flex align-items-center justify-content-end">
          {jwt?.role === '1' && (
            <>
              <button
                className="btn btn-light color-2 btn_md w-90px"
                onClick={handleModify}
              >
                수정
              </button>
              <button
                className="btn btn-danger btn_md w-90px ms-5px"
                onClick={handleDelete}
              >
                삭제
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Footer;
