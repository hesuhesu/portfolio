import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetNotificationList } from '../../../../hooks/notification/useGetNotificationList';
import ExperienceNotificationPopup from '../../../components/ExperienceNotificationPopup';
import NotificationPopup from '../../../components/NotificationPopup';
import { useExperienceNotifications } from '../../../experience/experienceNotificationStore';
import useGoToNavigation from '../../../hooks/useGoToNavigation';
import {
  useExperienceHeaderMenu,
  useHeaderMenu,
} from '../../../hooks/useHeaderMenu';
import { useModal } from '../../../hooks/useModal';
import { useRole } from '../../../hooks/useRole';
import { jwtInfo, siteInfo } from '../../../state';

const Header = ({ experience }: { experience?: boolean }) => {
  const jwt = useAtomValue(jwtInfo);
  const site = useAtomValue(siteInfo);
  const location = useLocation();

  const headerMenu = useHeaderMenu();
  const experienceHeaderMenu = useExperienceHeaderMenu();
  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { data: getNotificationList } = useGetNotificationList(experience);
  const experienceNotifications = useExperienceNotifications();

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      title: '자재 요청 관리',
      contents: `${experience ? '체험을 종료' : '로그아웃 '}하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        localStorage.setItem('modalOpen', 'true');
        goToNavigation('', {}, true);
      },
    });
  };

  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [experiencePosition, setExperiencePosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const isDashboard = location?.pathname?.includes('dashboard');
  const hasSite = !!site;

  return (
    <>
      {position && (
        <NotificationPopup
          data={getNotificationList}
          position={position}
          onClose={() => setPosition(null)}
        />
      )}
      {experiencePosition && (
        <ExperienceNotificationPopup
          position={experiencePosition}
          onClose={() => setExperiencePosition(null)}
        />
      )}
      {experience ? (
        <>
          <header className='web_header'>
            <div className='header_contents_wrap'>
              <article className='left flex_row_center'>
                {/* {shouldShowSiteName && <b>AAAA현장명</b>} */}
                {hasSite && <b>{site?.siteName}</b>}
                {/* {isDashboard && role === 2 && <SiteListComponent />} */}
                <div className='local_nav'>
                  <span className='menu1'>{experienceHeaderMenu.menu1}</span>
                  <span className='menu2'>{experienceHeaderMenu.menu2}</span>
                </div>
              </article>
              <article className='right flex_row_center'>
                <button
                  className={`alarm ${experienceNotifications.some((n) => Number(n.isRead) === 0) ? 'on' : 'off'}`}
                  onClick={(e) =>
                    setExperiencePosition({ x: e.clientX, y: e.clientY })
                  }
                />
                <span
                  className='user pointer'
                  // onClick={() => goToNavigation('experience-mypage', {}, false)}
                >
                  {jwt?.uname ? jwt.uname + '님' : '-'}
                </span>
                <button className='logout' onClick={handleLogout}>
                  로그아웃
                </button>
              </article>
            </div>
          </header>
        </>
      ) : (
        <>
          <header className='web_header'>
            <div className='header_contents_wrap'>
              <article className='left flex_row_center'>
                {/* {shouldShowSiteName && <b>AAAA현장명</b>} */}
                {hasSite && <b>{site?.siteName}</b>}
                {/* {isDashboard && role === 2 && <SiteListComponent />} */}
                <div className='local_nav'>
                  <span className='menu1'>{headerMenu.menu1}</span>
                  <span className='menu2'>{headerMenu.menu2}</span>
                </div>
              </article>
              <article className='right flex_row_center'>
                <button
                  className={`alarm ${getNotificationList?.some((n: any) => Number(n.isRead) === 0) ? 'on' : 'off'}`}
                  onClick={(e) => setPosition({ x: e.clientX, y: e.clientY })}
                />
                <span
                  className='user pointer'
                  onClick={() => goToNavigation('mypage', {}, false)}
                >
                  {jwt?.uname ? jwt.uname + '님' : '-'}
                </span>
                <button className='logout' onClick={handleLogout}>
                  로그아웃
                </button>
              </article>
            </div>
          </header>
        </>
      )}
    </>
  );
};

export default Header;
