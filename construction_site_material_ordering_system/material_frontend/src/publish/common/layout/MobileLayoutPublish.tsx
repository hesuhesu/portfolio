import { Outlet, useLocation } from 'react-router-dom';
import MobileFooterPublish from './MobileFooterPublish';
import MobileHeaderPublilsh from './MobileHeaderPublilsh';

// 경로별 타이틀 매핑 객체
const pathTitleMap: Record<string, string> = {
  mypage: '마이페이지',
  material_request: '지급요청 현황',
  worksite_manage1: '현장관리',
  worksite_manage2: '현장관리',
  contact1: '문의하기',
  contact2: '문의하기',
  purchase_request: '구매요청 현황',
};

const MobileLayoutPublish = () => {
  const location = useLocation();

  // 현재 경로에 맞는 타이틀 찾기
  const getHeaderTitle = () => {
    // publish/m/ 이후의 경로 추출
    const pathSegments = location.pathname.split('/');
    const publishMIndex = pathSegments.indexOf('m');

    if (publishMIndex !== -1 && publishMIndex + 1 < pathSegments.length) {
      const currentPath = pathSegments[publishMIndex + 1];
      return pathTitleMap[currentPath] || '마이페이지';
    }

    return '마이페이지'; // 기본값
  };

  return (
    <>
      <div className='mobile_wrapper'>
        <MobileHeaderPublilsh headerTitle={getHeaderTitle()} />
        <div className='mobile_contents_wrap'>
          <main className='mobile_contents'>
            <Outlet />
          </main>
          <MobileFooterPublish />
        </div>
      </div>
    </>
  );
};

export default MobileLayoutPublish;
