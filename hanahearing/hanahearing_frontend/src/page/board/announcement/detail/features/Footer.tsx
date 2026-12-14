import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../../common/state';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useDeleteBoardNoticeNoticesId } from '../../hooks/useDeleteBoardNoticeNoticesId';
import { useModal } from '../../../../../common/hooks/useModal';

const Footer = ({ id, authorId }: { id: string; authorId?: number }) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: deleteBoardNoticeNoticesId } =
    useDeleteBoardNoticeNoticesId();

  // 본부는 기존과 동일 전체 권한, 가맹·직원은 작성자(authorId)만 수정·삭제 노출
  const isHeadquarters = jwt?.role === '1';
  const isNoticeAuthor =
    authorId != null &&
    jwt?.userId != null &&
    String(authorId) === String(jwt.userId);
  const canEditOrDelete = isHeadquarters || isNoticeAuthor;

  const handleGoToList = () =>
    goToNavigation('board/announcement/main', {}, false);
  const handleModify = () =>
    goToNavigation(`board/announcement/modify/${id}`, {}, false);
  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: '공지사항 삭제',
      contents: '해당 공지사항을 삭제하겠습니까?',
      type: 'warning',
      callback: () => {
        deleteBoardNoticeNoticesId(Number(id), {
          onSuccess: () => {
            // goToNavigation('board/announcement/main', {}, false);
            handleModal({
              isOpen: true,
              title: '삭제 성공',
              contents: '공지사항 게시물 삭제가 완료되었습니다.',
              type: 'confirm',
              closeAction: () => {
                goToNavigation('board/announcement/main', {}, false);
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
          {canEditOrDelete && (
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
