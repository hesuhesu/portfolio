import { useAtomValue } from 'jotai';
import { useLocation, useParams } from 'react-router-dom';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { jwtInfo, schoolInfo } from '../../../common/state';
import { useGetCommunityNoticeOid } from '../../../hooks/community/useGetCommunityNoticeOid';
import { useDeleteOwnerCommunityNoticeOid } from '../../../hooks/owner-community/useDeleteOwnerCommunityNoticeOid';
import Content from './features/Content';
import Reply from './features/Reply';

const CommunityTab1Detail = () => {
  const { id } = useParams<{ id: string }>(); // 경로에 :id 가 있을 경우
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();

  const { data: getCommunityNoticeOid } = useGetCommunityNoticeOid(Number(id));
  const { mutate: deleteOwnerCommunityNoticeOid } =
    useDeleteOwnerCommunityNoticeOid();

  const pageNo =
    typeof location.state?.pageNo === 'number' ? location.state.pageNo : 1;
  const handleGoToList = () =>
    goToNavigation(
      `community/tab-1?pageNo=${pageNo}`,
      { focusOid: Number(id), pageNo },
      false,
    );

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: '공지사항 삭제',
      contents: '공지사항을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        deleteOwnerCommunityNoticeOid(Number(id));
      },
    });
  };

  const handleModify = () =>
    goToNavigation(
      'community/tab-1/register',
      {
        content: getCommunityNoticeOid?.content,
        title: getCommunityNoticeOid?.title,
        files: getCommunityNoticeOid?.files,
        flag: getCommunityNoticeOid?.flag,
        popupYn: getCommunityNoticeOid?.popupYn ?? 'N',
        popupStartAt: getCommunityNoticeOid?.popupStartAt ?? '',
        popupEndAt: getCommunityNoticeOid?.popupEndAt ?? '',
        popupPriority: getCommunityNoticeOid?.popupPriority ?? 1,
        oid: id,
      },
      false,
    );

  return (
    <div className='common_page_wrap2'>
      <PageLocalNav
        menu1='커뮤니티'
        menu2='공지사항'
        showMenu3
        menu3='상세 조회'
      />
      <Content getCommunityNoticeOid={getCommunityNoticeOid} />
      <Reply getCommunityNoticeOid={getCommunityNoticeOid} />
      {jwt?.role?.toUpperCase() === 'OWNER' ? (
        <div className='flex_row_between'>
          <div className='flex_row g-8px'>
            <TotalBtn
              btnText='목록'
              className='line w-95px h-46px'
              onClick={handleGoToList}
            />
            <TotalBtn
              btnText='삭제'
              className='line w-95px h-46px'
              onClick={handleDelete}
            />
          </div>
          <TotalBtn
            btnText='수정'
            className='line w-95px h-46px'
            onClick={handleModify}
          />
        </div>
      ) : (
        <div className='flex_row'>
          <TotalBtn
            btnText='목록'
            className='line w-95px h-46px'
            onClick={handleGoToList}
          />
        </div>
      )}
    </div>
  );
};

export default CommunityTab1Detail;
