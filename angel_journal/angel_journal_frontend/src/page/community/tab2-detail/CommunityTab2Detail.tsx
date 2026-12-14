import { useLocation, useParams } from 'react-router-dom';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { useGetCommunityQnaOid } from '../../../hooks/community/useGetCommunityQnaOid';
import { useDeleteOwnerCommunityQnaOid } from '../../../hooks/owner-community/useDeleteOwnerCommunityQnaOid';
import { useDeleteCommunityQnaOid } from '../../../hooks/community/useDeleteCommunityQnaOid';
import Content from './features/Content';
import Reply from './features/Reply';
import { jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import WriterInformationModal from '../mod/WriterInformationModal';
import { useState } from 'react';

const CommunityTab2Detail = () => {
  const jwt = useAtomValue(jwtInfo);
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { data: getCommunityQnaOid } = useGetCommunityQnaOid(Number(id));
  const { mutate: deleteOwnerCommunityQnaOid } =
    useDeleteOwnerCommunityQnaOid();
  const { mutate: deleteCommunityQnaOid } = useDeleteCommunityQnaOid();

  const isOwner = jwt?.role?.toUpperCase() === 'OWNER';

  const pageNo =
    typeof location.state?.pageNo === 'number' ? location.state.pageNo : 1;
  const handleGoToList = () =>
    goToNavigation(
      `community/tab-2?pageNo=${pageNo}`,
      { focusOid: Number(id), pageNo },
      false,
    );

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: 'Q&A 삭제',
      contents: 'Q&A를 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        if (isOwner) {
          deleteOwnerCommunityQnaOid(Number(id));
        } else {
          deleteCommunityQnaOid(Number(id));
        }
      },
    });
  };

  const handleModify = () =>
    goToNavigation(
      'community/tab-2/register',
      {
        content: getCommunityQnaOid?.content,
        title: getCommunityQnaOid?.title,
        files: getCommunityQnaOid?.files,
        flag: getCommunityQnaOid?.flag,
        oid: id,
      },
      false,
    );

  return (
    <div className='common_page_wrap2'>
      <PageLocalNav menu1='커뮤니티' menu2='Q&A' showMenu3 menu3='상세 조회' />
      <Content getCommunityQnaOid={getCommunityQnaOid} />
      <Reply getCommunityQnaOid={getCommunityQnaOid} />
      {jwt?.role?.toUpperCase() === 'OWNER' ||
      getCommunityQnaOid?.isMine === true ? (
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

export default CommunityTab2Detail;
