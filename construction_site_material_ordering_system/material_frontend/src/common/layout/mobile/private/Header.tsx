import { useAtomValue } from 'jotai';
import useGoToNavigation from '../../../hooks/useGoToNavigation';
import {
  useExperienceMobileHeaderMenu,
  useMobileHeaderMenu,
} from '../../../hooks/useHeaderMenu';
import { useModal } from '../../../hooks/useModal';
import { jwtInfo, siteInfo } from '../../../state';

import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetNotificationList } from '../../../../hooks/notification/useGetNotificationList';
import NotificationPopup from '../../../components/NotificationPopup';
import ExperienceNotificationPopup from '../../../components/ExperienceNotificationPopup';
import { useExperienceNotifications } from '../../../experience/experienceNotificationStore';
import { useRole } from '../../../hooks/useRole';
import ToLeeModal from '../../../mod/ToLeeModal';

const MobileHeader = ({
  experience,
  headerClass,
}: {
  experience?: boolean;
  headerClass?: string;
}) => {
  const site = useAtomValue(siteInfo);

  const jwt = useAtomValue(jwtInfo);
  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();
  const currentPath = location.pathname;

  /** 체험 레이아웃에서는 알림 API 폴링 비활성 — 데스크톱 Header와 동일 */
  const { data: getNotificationList } = useGetNotificationList(experience);
  const experienceNotifications = useExperienceNotifications();

  // 경로 매핑 함수
  const getActiveClass = (path: string) => {
    return currentPath.includes(path) ? 'active' : '';
  };

  const handleToLeeModal = () => {
    handleModal({
      isOpen: true,
      title: '이대리에게',
      className: 'm_md',
      contents: <ToLeeModal />,
      type: '',
      depth: 1,
    });
  };

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      title: '자재 요청 관리',
      contents: `${experience ? '체험을 종료' : '로그아웃 '}하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        goToNavigation('', {}, true);
      },
    });
  };

  const headerMenu = useMobileHeaderMenu();
  const experienceMobileHeaderMenu = useExperienceMobileHeaderMenu();

  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      sidebarRef.current &&
      !sidebarRef.current.contains(event.target as Node) &&
      isOpen
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  return (
    <>
      {isNotificationOpen &&
        (experience ? (
          <ExperienceNotificationPopup
            onClose={() => setIsNotificationOpen(false)}
          />
        ) : (
          <NotificationPopup
            data={getNotificationList}
            onClose={() => setIsNotificationOpen(false)}
          />
        ))}

      <header className={`mobile_header ${headerClass}`}>
        <nav className='my_sidemenu'>
          <div className='navbar-header'>
            {/* {site && Number(jwt?.ulevel) !== 2 && <b>{site?.siteName}</b>} */}
            <div className='header_left_wrap'>
              <h2>
                {experience
                  ? experienceMobileHeaderMenu?.menu1
                  : headerMenu?.menu1}
                {/* {site?.siteName && ` (${site.siteName})`} */}
              </h2>
            </div>

            <div className='header_right_wrap flex_row_center g-14px'>
              <button
                className={`alarm ver2 ${
                  (
                    experience
                      ? experienceNotifications.some(
                          (n) => Number(n.isRead) === 0,
                        )
                      : (getNotificationList?.some(
                          (n) => Number(n.isRead) === 0,
                        ) ?? false)
                  )
                    ? 'on'
                    : 'off'
                }`}
                onClick={toggleNotification}
              />

              <button
                className={`hamburger-btn ${isOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-label='메뉴 토글'
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
              {/* <button className="mo-search-btn" /> */}
            </div>
          </div>
          {experience ? (
            <div
              className={`menu-sidebar ${isOpen ? 'open' : ''}`}
              ref={sidebarRef}
            >
              <ul className='menu-list'>
                <li>
                  <h1 className='sidebar_logo'>이대리의 자재 요청 관리</h1>
                  <button className='close_btn' onClick={handleClose} />
                </li>
                <li>
                  <b>{jwt?.uname}</b>님
                </li>
                <li
                  className={`m-menu m3 ${getActiveClass('m/experience-material-request')} fadeInUp-1`}
                  onClick={() => {
                    goToNavigation('m/experience-material-request', {}, false);
                    setIsOpen(false);
                  }}
                >
                  <a>
                    <span>지급 요청</span>
                  </a>
                </li>
                <li
                  className={`m-menu m4 ${getActiveClass('m/experience-purchase-request')} fadeInUp-1`}
                  onClick={() => {
                    goToNavigation('m/experience-purchase-request', {}, false);
                    setIsOpen(false);
                  }}
                >
                  <a>
                    <span>구매 요청</span>
                  </a>
                </li>
                {site && (
                  <li
                    className={`m-menu b4 ${getActiveClass(`m/experience-worksite-management`)} fadeInUp-1`}
                    onClick={() => {
                      goToNavigation(
                        `m/experience-worksite-management/detail/${site.siteId}`,
                        {},
                        false,
                      );
                      setIsOpen(false);
                    }}
                  >
                    <a>
                      <span>현장관리</span>
                    </a>
                  </li>
                )}
                <li
                  className={`m-menu m7 ${getActiveClass('m/contact')} fadeInUp-1`}
                  onClick={() => {
                    handleToLeeModal();
                    setIsOpen(false);
                  }}
                >
                  <a>
                    <span>문의하기</span>
                  </a>
                </li>
              </ul>
              <div className='logout_wrap'>
                <button className='logout' onClick={handleLogout}>
                  로그아웃
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`menu-sidebar ${isOpen ? 'open' : ''}`}
              ref={sidebarRef}
            >
              <ul className='menu-list'>
                <li>
                  <h1 className='sidebar_logo'>이대리의 자재 요청 관리</h1>
                  <button className='close_btn' onClick={handleClose} />
                </li>
                <li>
                  <b>{jwt?.uname}</b>님
                </li>
                {/* level 1,2 도 아니면서 현장도 선택하지 않음 */}
                {role === null && (
                  <>
                    {/* <li
                    className={`m-menu m1 ${getActiveClass('m/dashboard')}`}
                    onClick={() => goToNavigation('m/dashboard', {}, false)}
                  >
                    <a>대시보드</a>
                  </li> */}
                    <li
                      className={`m-menu m5 ${getActiveClass('m/mypage')}`}
                      onClick={() => {
                        goToNavigation('m/mypage', {}, false);
                        setIsOpen(false);
                      }}
                    >
                      <a>마이페이지</a>
                    </li>
                    <li
                      className={`m-menu m7 ${getActiveClass('m/contact')}`}
                      onClick={() => {
                        handleToLeeModal();
                        setIsOpen(false);
                      }}
                    >
                      <a>문의하기</a>
                    </li>
                    {/* <li
                    className={`m-menu m2 ${getActiveClass('m/landing')}`}
                    onClick={() => {
                      window.open(
                        `${import.meta.env.VITE_URL_PATH}/m/landing`,
                        '_blank',
                      );
                      setIsOpen(false);
                    }}
                  >
                    <a>홍보페이지</a>
                  </li> */}
                    {/* {site && (
                    <li
                      className={`m-menu m3 ${getActiveClass('m/material-request')}`}
                      onClick={() =>
                        goToNavigation('m/material-request', {}, false)
                      }
                    >
                      <a>자재 요청</a>
                    </li>
                  )}
                  {site && (
                    <li
                      className={`m-menu m4 ${getActiveClass('m/purchase-request')}`}
                      onClick={() =>
                        goToNavigation('m/purchase-request', {}, false)
                      }
                    >
                      <a>구매 요청</a>
                    </li>
                  )} */}
                  </>
                )}
                {/* 관리자 모바일 */}
                {(role === 5 || role === 4 || role === 3 || role === 2) && (
                  <>
                    {/* <li
                    className={`m-menu m1 ${getActiveClass('m/dashboard')}`}
                    onClick={() => goToNavigation('m/dashboard', {}, false)}
                  >
                    <a>대시보드</a>
                  </li> */}
                    {/* {role === 2 && (
                    <li
                      className={`m-menu c3 ${getActiveClass('m/company-management')}`}
                      onClick={() => {
                        goToNavigation(
                          `m/company-management/detail/${jwt?.companyInfo?.companyId}`,
                          {},
                          false,
                        );
                        setIsOpen(false);
                      }}
                    >
                      <a>
                        <span>회사관리</span>
                      </a>
                    </li>
                  )} */}
                    {/* {site && (role === 2 || role === 3) && (
                    <li
                      className={`m-menu b5 ${getActiveClass('m/material-register')} fadeInUp-1`}
                      onClick={() =>
                        goToNavigation('m/material-register/tab-1', {}, false)
                      }
                    >
                      <a>
                        <span>자재등록</span>
                      </a>
                    </li>
                  )} */}
                    {site && (
                      <li
                        className={`m-menu m3 ${getActiveClass('m/material-request')} fadeInUp-1`}
                        onClick={() => {
                          goToNavigation('m/material-request', {}, false);
                          setIsOpen(false);
                        }}
                      >
                        <a>
                          <span>지급 요청</span>
                        </a>
                      </li>
                    )}
                    {site && (
                      <li
                        className={`m-menu m4 ${getActiveClass('m/purchase-request')} fadeInUp-1`}
                        onClick={() => {
                          goToNavigation('m/purchase-request', {}, false);
                          setIsOpen(false);
                        }}
                      >
                        <a>
                          <span>구매 요청</span>
                        </a>
                      </li>
                    )}
                    {/** 회사 대표는 현장 목록으로 이동 */}
                    {!site && role === 2 && (
                      <li
                        className={`m-menu b4 ${getActiveClass(`m/worksite-management`)} fadeInUp-1`}
                        onClick={() => {
                          goToNavigation(`m/worksite-management`, {}, false);
                          setIsOpen(false);
                        }}
                      >
                        <a>
                          <span>현장관리</span>
                        </a>
                      </li>
                    )}
                    {/** 회사 대표가 아니면서 현장이 선택되었을 때 */}
                    {site && role !== 5 && (
                      <li
                        className={`m-menu b4 ${getActiveClass(`m/worksite-management`)} fadeInUp-1`}
                        onClick={() => {
                          goToNavigation(
                            `m/worksite-management/detail/${site.siteId}`,
                            {},
                            false,
                          );
                          setIsOpen(false);
                        }}
                      >
                        <a>
                          <span>현장관리</span>
                        </a>
                      </li>
                    )}
                    <li
                      className={`m-menu m5 ${getActiveClass('m/mypage')} fadeInUp-1`}
                      onClick={() => {
                        goToNavigation('m/mypage', {}, false);
                        setIsOpen(false);
                      }}
                    >
                      <a>
                        <span>마이페이지</span>
                      </a>
                    </li>
                    <li
                      className={`m-menu m7 ${getActiveClass('m/contact')} fadeInUp-1`}
                      onClick={() => {
                        handleToLeeModal();
                        setIsOpen(false);
                      }}
                    >
                      <a>
                        <span>문의하기</span>
                      </a>
                    </li>
                    {/* <li
                    className={`m-menu m2 ${getActiveClass('m/landing')}`}
                    onClick={() => {
                      window.open(
                        `${import.meta.env.VITE_URL_PATH}/m/landing`,
                        '_blank',
                      );
                      setIsOpen(false);
                    }}
                  >
                    <a>홍보페이지</a>
                  </li> */}
                  </>
                )}

                {/* 통합관리자 LV1 */}
                {role === 1 && (
                  <>
                    {/* <li
                    className={`m-menu m1 ${getActiveClass('m/dashboard')} fadeInUp-1`}
                    onClick={() => goToNavigation('m/dashboard', {}, false)}
                  >
                    <a>
                      <span>대시보드</span>
                    </a>
                  </li> */}
                    {/* <li
                    className={`m-menu m2 ${getActiveClass('m/account-management')} fadeInUp-1`}
                    onClick={() =>
                      goToNavigation('m/account-management', {}, false)
                    }
                  >
                    <a>
                      <span>계정관리</span>
                    </a>
                  </li> */}
                    {/* <li
                    className={`m-menu c3 ${getActiveClass('m/company-management')}`}
                    onClick={() =>
                      goToNavigation('m/company-management', {}, false)
                    }
                  >
                    <a>
                      <span>회사관리</span>
                    </a>
                  </li> */}
                    <li
                      className={`m-menu m7 ${getActiveClass('m/contact')} fadeInUp-1`}
                      onClick={() => {
                        goToNavigation('m/contact', {}, false);
                        setIsOpen(false);
                      }}
                    >
                      <a>
                        <span>문의관리</span>
                      </a>
                    </li>
                    {/* <li
                    className={`m-menu c5 ${getActiveClass('m/search-management')} fadeInUp-1`}
                    onClick={() =>
                      goToNavigation('m/search-management', {}, false)
                    }
                  >
                    <a>
                      <span>검색관리</span>
                    </a>
                  </li> */}
                  </>
                )}
              </ul>

              <div className='logout_wrap'>
                <button className='logout' onClick={handleLogout}>
                  로그아웃
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default MobileHeader;
