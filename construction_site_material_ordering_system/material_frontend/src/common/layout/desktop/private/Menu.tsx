import { useAtomValue } from 'jotai';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../../hooks/useGoToNavigation';
import { useModal } from '../../../hooks/useModal';
import { useRole } from '../../../hooks/useRole';
import ToLeeModal from '../../../mod/ToLeeModal';
import { siteInfo } from '../../../state';

const Menu = ({ experience }: { experience?: boolean }) => {
  const site = useAtomValue(siteInfo);
  const { role, companyId } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();
  const currentPath = location.pathname;

  // 경로 매핑 함수
  const getActiveClass = (path: string) => {
    return currentPath.includes(path) ? 'active' : '';
  };

  const handleToLeeModal = () => {
    handleModal({
      isOpen: true,
      title: '이대리에게',
      className: 'm_md',
      contents: <ToLeeModal experience={experience} />,
      type: '',
      depth: 1,
    });
  };

  return (
    <>
      {/** 체험하기 존 */}
      {experience ? (
        <nav className='web_nav_wrap user-select-none'>
          <h1>
            <a
              className='ft-17px'
              onClick={() => {
                goToNavigation('experience-dashboard', {}, false);
              }}
            >
              이대리의
              <br />
              자재 요청 관리
            </a>
          </h1>

          {/* 현장 선택 및 회사 대표 */}
          <ul className='nav_ver2'>
            <li
              className={`b1 ${getActiveClass('experience-dashboard')} fadeInUp-1`}
              onClick={() => goToNavigation('experience-dashboard', {}, false)}
            >
              <a>
                <span>대시보드</span>
              </a>
            </li>
            {/* <li
              className={`b3 ${getActiveClass(`experience-company-management/detail/${companyId}`)} fadeInUp-1`}
              onClick={() =>
                goToNavigation(
                  `experience-company-management/detail/${companyId}`,
                  {},
                  false,
                )
              }
            >
              <a>
                <span>회사관리</span>
              </a>
            </li> */}
            {site && (role === 2 || role === 3) && (
              <li
                className={`b5 ${getActiveClass('experience-material-register')} fadeInUp-1`}
                onClick={() =>
                  goToNavigation(
                    'experience-material-register/tab-1',
                    {},
                    false,
                  )
                }
              >
                <a>
                  <span>자재등록</span>
                </a>
              </li>
            )}
            {site && (
              <li
                className={`b6 ${getActiveClass('experience-material-request')} fadeInUp-1`}
                onClick={() =>
                  goToNavigation('experience-material-request', {}, false)
                }
              >
                <a>
                  <span>지급 요청</span>
                </a>
              </li>
            )}
            {site && (
              <li
                className={`b7 ${getActiveClass('experience-purchase-request')} fadeInUp-1`}
                onClick={() =>
                  goToNavigation('experience-purchase-request', {}, false)
                }
              >
                <a>
                  <span>구매 요청</span>
                </a>
              </li>
            )}
            {/** 회사 대표가 아니면서 현장이 선택되었을 때 */}
            {site && role !== 5 && (
              <li
                className={`b4 ${getActiveClass(`experience-worksite-management`)} fadeInUp-1`}
                onClick={() =>
                  goToNavigation(
                    `experience-worksite-management/detail/${site.siteId}`,
                    {},
                    false,
                  )
                }
              >
                <a>
                  <span>현장관리</span>
                </a>
              </li>
            )}
            {/* <li
              className={`a5 ${getActiveClass('experience-mypage')} fadeInUp-1`}
              onClick={() => goToNavigation('experience-mypage', {}, false)}
            >
              <a>
                <span>마이페이지</span>
              </a>
            </li> */}
            <li
              className={`b8 ${getActiveClass('experience-contact')} fadeInUp-1`}
              // onClick={() => goToNavigation('experience-contact', {}, false)}
              onClick={handleToLeeModal}
            >
              <a>
                <span>문의하기</span>
              </a>
            </li>
          </ul>
        </nav>
      ) : (
        <nav className='web_nav_wrap user-select-none'>
          <h1>
            <a
              className='ft-17px'
              onClick={() => {
                if (role === 5 || role === null) {
                  goToNavigation('mypage', {}, false);
                  return;
                }
                goToNavigation('dashboard', {}, false);
                return;
              }}
            >
              이대리의
              <br />
              자재 요청 관리
            </a>
          </h1>
          {/* level 1,2 도 아니면서 현장도 선택하지 않음 */}
          {role === null && (
            <ul className='nav_ver1'>
              {/* <li
              className={`a1 ${getActiveClass('dashboard')}`}
              onClick={() => goToNavigation('dashboard', {}, false)}
            >
              <a>
                <span>대시보드</span>
              </a>
            </li> */}
              <li
                className={`a5 ${getActiveClass('mypage')} fadeInUp-1`}
                onClick={() => goToNavigation('mypage', {}, false)}
              >
                <a>
                  <span>마이페이지</span>
                </a>
              </li>
              <li
                className={`a7 ${getActiveClass('contact')} fadeInUp-1`}
                // onClick={() => goToNavigation('contact', {}, false)}
                onClick={handleToLeeModal}
              >
                <a>
                  <span>문의하기</span>
                </a>
              </li>
              {/* <li
              className={`a2 ${getActiveClass('landing')} fadeInUp-1`}
              onClick={() =>
                window.open(
                  `${import.meta.env.VITE_URL_PATH}/landing`,
                  '_blank',
                )
              }
            >
              <a>
                <span>홍보페이지</span>
              </a>
            </li> */}
              {/* {site && (
              <li
                className={`a3 ${getActiveClass('material-request')} fadeInUp-1`}
                onClick={() => goToNavigation('material-request', {}, false)}
              >
                <a>
                  <span>자재 요청</span>
                </a>
              </li>
            )}
            {site && (
              <li
                className={`a4 ${getActiveClass('purchase-request')} fadeInUp-1`}
                onClick={() => goToNavigation('purchase-request', {}, false)}
              >
                <a>
                  <span>구매 요청</span>
                </a>
              </li>
            )}
            {site && (
              <li
                className={`a6 ${getActiveClass('worksite-management')}`}
                onClick={() => goToNavigation('worksite-management', {}, false)}
              >
                <a>
                  <span>현장 관리</span>
                </a>
              </li>
            )} */}
            </ul>
          )}

          {/* 현장 선택 및 회사 대표 */}
          {(role === 5 || role === 4 || role === 3 || role === 2) && (
            <ul className='nav_ver2 user-select-none'>
              {role && (
                <li
                  className={`b1 ${getActiveClass('dashboard')} fadeInUp-1`}
                  onClick={() => goToNavigation('dashboard', {}, false)}
                >
                  <a>
                    <span>대시보드</span>
                  </a>
                </li>
              )}
              {role === 2 && (
                <li
                  className={`b3 ${getActiveClass(`company-management/detail/${companyId}`)} fadeInUp-1`}
                  onClick={() =>
                    goToNavigation(
                      `company-management/detail/${companyId}`,
                      {},
                      false,
                    )
                  }
                >
                  <a>
                    <span>회사관리</span>
                  </a>
                </li>
              )}
              {site && (role === 2 || role === 3) && (
                <li
                  className={`b5 ${getActiveClass('material-register')} fadeInUp-1`}
                  onClick={() =>
                    goToNavigation('material-register/tab-1', {}, false)
                  }
                >
                  <a>
                    <span>자재등록</span>
                  </a>
                </li>
              )}
              {site && (
                <li
                  className={`b6 ${getActiveClass('material-request')} fadeInUp-1`}
                  onClick={() => goToNavigation('material-request', {}, false)}
                >
                  <a>
                    <span>지급 요청</span>
                  </a>
                </li>
              )}
              {site && (
                <li
                  className={`b7 ${getActiveClass('purchase-request')} fadeInUp-1`}
                  onClick={() => goToNavigation('purchase-request', {}, false)}
                >
                  <a>
                    <span>구매 요청</span>
                  </a>
                </li>
              )}
              {/** 회사 대표는 현장 목록으로 이동 */}
              {!site && role === 2 && (
                <li
                  className={`b4 ${getActiveClass(`worksite-management`)} fadeInUp-1`}
                  onClick={() =>
                    goToNavigation(`worksite-management`, {}, false)
                  }
                >
                  <a>
                    <span>현장관리</span>
                  </a>
                </li>
              )}
              {/** 회사 대표가 아니면서 현장이 선택되었을 때 */}
              {site && role !== 5 && (
                <li
                  className={`b4 ${getActiveClass(`worksite-management`)} fadeInUp-1`}
                  onClick={() =>
                    goToNavigation(
                      `worksite-management/detail/${site.siteId}`,
                      {},
                      false,
                    )
                  }
                >
                  <a>
                    <span>현장관리</span>
                  </a>
                </li>
              )}
              <li
                className={`a5 ${getActiveClass('mypage')} fadeInUp-1`}
                onClick={() => goToNavigation('mypage', {}, false)}
              >
                <a>
                  <span>마이페이지</span>
                </a>
              </li>
              <li
                className={`b8 ${getActiveClass('contact')} fadeInUp-1`}
                // onClick={() => goToNavigation('contact', {}, false)}
                onClick={handleToLeeModal}
              >
                <a>
                  <span>문의하기</span>
                </a>
              </li>
              {/* <li
              className={`a2 ${getActiveClass('landing')} fadeInUp-1`}
              onClick={() =>
                window.open(
                  `${import.meta.env.VITE_URL_PATH}/landing`,
                  '_blank',
                )
              }
            >
              <a>
                <span>홍보페이지</span>
              </a>
            </li> */}
            </ul>
          )}

          {/* 통합관리자 LV1 */}
          {role === 1 && (
            <ul className='nav_ver3 user-select-none'>
              <li
                className={`c1 ${getActiveClass('dashboard')} fadeInUp-1`}
                onClick={() => goToNavigation('dashboard', {}, false)}
              >
                <a>
                  <span>대시보드</span>
                </a>
              </li>
              <li
                className={`c2 ${getActiveClass('account-management')} fadeInUp-1`}
                onClick={() => goToNavigation('account-management', {}, false)}
              >
                <a>
                  <span>계정관리</span>
                </a>
              </li>
              <li
                className={`c3 ${getActiveClass('company-management')} fadeInUp-1`}
                onClick={() => goToNavigation('company-management', {}, false)}
              >
                <a>
                  <span>회사관리</span>
                </a>
              </li>
              <li
                className={`c4 ${getActiveClass('contact')} fadeInUp-1`}
                onClick={() => goToNavigation('contact', {}, false)}
              >
                <a>
                  <span>문의관리</span>
                </a>
              </li>
              <li
                className={`c5 ${getActiveClass('search-management')} fadeInUp-1`}
                onClick={() => goToNavigation('search-management', {}, false)}
              >
                <a>
                  <span>검색관리</span>
                </a>
              </li>
            </ul>
          )}
        </nav>
      )}
    </>
  );
};

export default Menu;
