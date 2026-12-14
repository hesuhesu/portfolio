import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { gymInfo, jwtInfo, showToastAtom } from '../state';
import { usePostV1MySelect } from '../../hooks/master_management/usePostV1MySelect';
import { parseJsonData } from '../utils/parseJsonData';
import type { Location } from 'react-router-dom';
import { getGym } from '../utils/getGym';
import {
  defaultGetV1GymGymInfoImageViewApiForm,
  GetV1GymGymInfoImageViewApiForm,
} from '../../interface/stamp_admin_management';
import { useGetV1GymGymInfoImageViewLogo } from '../../hooks/stamp_admin_management/useGetV1GymGymInfoImageView';
import { useModal } from '../hooks/useModal';
import CommonModal from '../mod/CommonModal';
import dayjs from 'dayjs';
import { usePostV1PromSchListMenu } from '../../hooks/stamp_advancement_management/usePostV1PromSchListMenu';
import AuditOutModal from '../mod/AuditOutModal';
import { useTranslation } from 'react-i18next';

const url = import.meta.env.VITE_URL_PATH;

interface GymInfo {
  gymId: string;
  gymName: string;
  gym_srvc_stts?: string;
}

const Menu = ({ location }: { location: Location }) => {
  const { t, i18n } = useTranslation();
  const jwt = useAtomValue(jwtInfo);
  const email = localStorage.getItem('t-nectEmail');
  const showToast = useSetAtom(showToastAtom);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const menuRef = useRef<HTMLDivElement>(null);
  const [openMenu, setOpenMenu] = useState<boolean>(true);
  const [, setGymAtom] = useAtom(gymInfo);
  const [gym, setGym] = useState<GymInfo | null>(getGym());
  const { data: postV1MySelect } = usePostV1MySelect({
    g_master_id: jwt?.sub || null,
    g_master_eml: email || null,
  });
  const [gymInfoImage, setGymInfoImage] = useState<GetV1GymGymInfoImageViewApiForm>({
    ...defaultGetV1GymGymInfoImageViewApiForm,
    g_master_id: jwt?.sub || null,
  });
  const { data: getV1GymGymInfoImageViewLogo } = useGetV1GymGymInfoImageViewLogo(gymInfoImage);
  const { data: postV1PromSchList } = usePostV1PromSchListMenu({
    g_master_id: jwt?.sub || null,
    gym_id: gym?.gymId || null,
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null); // 미리보기용 상태 추가
  const [gymList, setGymList] = useState<any>([]);
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);

  // 상단 infoBox 높이 계산해서 하단 nav height값 설정
  const infoboxRef = useRef<HTMLDivElement>(null);
  const innerDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      if (!infoboxRef.current || !innerDivRef.current || !menuRef.current) return;

      infoboxRef.current.offsetHeight;

      const menuWidth = window.getComputedStyle(menuRef.current).width;
      const isCollapsed =
        menuWidth === 'var(--nav-width-collapsed)' ||
        parseFloat(menuWidth) <=
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-width-collapsed'),
        );

      const infoboxHeight = infoboxRef.current.getBoundingClientRect().height;
      const maxHeight = `calc(100vh - ${infoboxHeight}px - 160px)`;
      innerDivRef.current.style.maxHeight = maxHeight;
      innerDivRef.current.style.minHeight = maxHeight;

      if (isCollapsed) {
        innerDivRef.current.style.maxHeight = '100%';
        innerDivRef.current.style.minHeight = '100%';
      }
    };

    const observer = new ResizeObserver(updateHeight);
    if (infoboxRef.current) observer.observe(infoboxRef.current);
    if (menuRef.current) observer.observe(menuRef.current);

    updateHeight();
    const timeoutId = setTimeout(updateHeight, 50);

    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    let el = document.getElementById('main-container');
    let page = document.getElementById('page_container');
    if (!openMenu) {
      // el?.setAttribute("class", "main-container full");
      page?.setAttribute('class', 'bootstrap_wrapper full');
    } else {
      // el?.setAttribute("class", "main-container");
      page?.setAttribute('class', 'bootstrap_wrapper');
    }
  }, [openMenu]);

  useEffect(() => {
    if (gym?.gymId && jwt?.sub) {
      setGymInfoImage({
        ...defaultGetV1GymGymInfoImageViewApiForm,
        gym_id: gym?.gymId,
        g_master_id: jwt?.sub,
      });

      if (gym?.gym_srvc_stts !== 'C' && location.pathname.includes('dashboard')) {
        handleGoToOtherPage('service/apply', true);
      }
    }
  }, [gym, jwt]);

  const [initialGymSet, setInitialGymSet] = useState(false); // 최초 설정 여부

  useEffect(() => {
    if (initialGymSet && !gym?.gymId) {
      handleGoToOtherPage('register_stamp/start');
      return;
    }
  }, [gym]);

  useEffect(() => {
    if (!getV1GymGymInfoImageViewLogo || !(getV1GymGymInfoImageViewLogo instanceof Blob)) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(getV1GymGymInfoImageViewLogo);
    setPreviewUrl(url);

    // 메모리 누수 방지용 revoke
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [getV1GymGymInfoImageViewLogo]);

  useEffect(() => {
    if (!postV1MySelect || !jwt || !email) return;

    // 💡 gymList는 매번 최신으로 반영
    const parsed = parseJsonData(postV1MySelect?.info?.GYM_LIST, [
      'GYM_ID',
      'GYM_NAME',
      'GYM_BIZ_REG',
      'GYM_SRVC_STTS',
    ]);

    const statusPriority = { C: 0, B: 1, A: 2 }; // 우선순위 정의

    const sortedGyms = [...parsed].sort((a, b) => {
      const aPriority = statusPriority[a.GYM_SRVC_STTS as keyof typeof statusPriority] ?? 3;
      const bPriority = statusPriority[b.GYM_SRVC_STTS as keyof typeof statusPriority] ?? 3;

      return aPriority - bPriority; // 숫자가 작을수록 먼저 오도록
    });

    setGymList(sortedGyms);

    const pathname = location.pathname;
    const match = pathname.match(/\/register_stamp\/modify\/([^/]+)/);
    const gymIdFromUrl = match?.[1];

    // ✅ success 경로일 경우 마지막 gym 선택
    if (
      pathname.includes('/register_stamp/create/success') ||
      pathname.includes('/register_stamp/modify/success')
    ) {
      if (sortedGyms.length > 0) {
        const lastGym = sortedGyms[sortedGyms.length - 1];
        const gymData = {
          gymId: String(lastGym.GYM_ID),
          gymName: String(lastGym.GYM_NAME),
          gym_srvc_stts: String(lastGym.GYM_SRVC_STTS),
        };
        localStorage.setItem('t-nectGym', JSON.stringify(gymData));
        setGym(gymData);
        setGymAtom(gymData);
        setInitialGymSet(true);
        return;
      }
    }

    // 🎯 최초 초기화 로직만 조건 분기
    if (initialGymSet) return;

    if (!sessionStorage.getItem('login')) {
      sessionStorage.setItem('login', 'true');
      if (sortedGyms.length === 0) {
        handleGoToOtherPage('register_stamp/start');
        return;
      }
    }

    const stored = localStorage.getItem('t-nectGym');
    if (stored) {
      try {
        const gymData = JSON.parse(stored);
        if (gymData?.gymId && gymData?.gymName) {
          setGym(gymData);
          setGymAtom(gymData);
          setInitialGymSet(true);
          return;
        }
      } catch (e) {
        // pass
      }
    }

    const gymToSelect = sortedGyms.find((gym: any) => gym.GYM_SRVC_STTS === 'C') || sortedGyms[0];
    if (gymToSelect) {
      const gymData = {
        gymId: String(gymToSelect.GYM_ID),
        gymName: String(gymToSelect.GYM_NAME),
        gym_srvc_stts: String(gymToSelect.GYM_SRVC_STTS),
      };
      localStorage.setItem('t-nectGym', JSON.stringify(gymData));
      setGym(gymData);
      setGymAtom(gymData);
    }

    setInitialGymSet(true);
  }, [postV1MySelect, jwt, email, location]);

  // useEffect(() => {
  //   const hasShownLoginAlert = sessionStorage.getItem('hasShownLoginAlert');

  //   // 1. 첫 로그인 시 한 번만 수행
  //   if (
  //     !hasShownLoginAlert &&
  //     postV1PromSchList?.sch_list &&
  //     Array.isArray(postV1PromSchList.sch_list)
  //   ) {
  //     const today = dayjs().startOf('day');
  //     const hasFutureSchedule = postV1PromSchList.sch_list.some((item: any) => {
  //       const scheduleDate = dayjs(item.PROM_SCH_YMD);
  //       return scheduleDate.isAfter(today); // 오늘 이후
  //     });

  //     // 2. 오늘 이후 승급일이 없는 경우에만 모달 호출
  //     if (!hasFutureSchedule) {
  //       handleModal({
  //         isOpen: true,
  //         noHeader: true,
  //         className: 'invite_confirmation_alert',
  //         modalSize: 'md',
  //         contents: (
  //           <CommonModal
  //             title={t('inviteConfirmAlertTitle')}
  //             content={t('inviteConfirmAlertContent')}
  //             callback={() =>
  //               handleGoToOtherPage('advancement_management/advancement/schedule/management')
  //             }
  //             oneButton={true}
  //             oneButtonText={t('saveButt')}
  //           />
  //         ),
  //         type: '',
  //       });
  //     }

  //     // 3. 조건 상관없이 한 번 체크했으면 플래그 저장 (모달 중복 방지)
  //     sessionStorage.setItem('hasShownLoginAlert', 'true');
  //   }
  // }, [postV1PromSchList]);

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'invite_confirmation_alert',
      modalSize: 'md',
      contents: (
        <CommonModal
          title={t('logoutButt')}
          content={t('logoutContent')}
          callback={() => handleGoToOtherPage('intro')}
        />
      ),
      type: '',
    });
  };

  const handleModify = (gymId: string, gymName: string) => {
    if (location.pathname.includes('advancement_audit/advancement/audit/progress')) {
      showToast({
        string: t('cannotChangeGymDuringTest'),
        type: 1, // 0이면 체크 or 확인용, 1이면 오류용
      });
      return;
    }
    const gymData = {
      gymId: gymId,
      gymName: gymName,
      gym_srvc_stts: gymList.find((item: any) => item.GYM_ID === gymId)?.GYM_SRVC_STTS || null,
    };
    localStorage.setItem('t-nectGym', JSON.stringify(gymData));
    setGym(gymData);
    setGymAtom(gymData);
    // 새 창 또는 새 탭에서 열기
    // const newUrl = `${import.meta.env.VITE_URL_PATH}/register_stamp/modify/${gymId}`;

    if (location.pathname.startsWith('/register_stamp/modify')) {
      // window.open(newUrl, '_blank');
      handleGoToOtherPage(`register_stamp/modify/${gymId}`);
    }
  };

  const handleAddStamp = () => handleGoToOtherPage('register_stamp/create');
  const handleGoToMyInfo = () => handleGoToOtherPage('my_info');

  const handleGoToOtherPage = (href: string, boolean: boolean = false) => {
    if (location.pathname.includes('advancement_audit/advancement/audit/progress')) {
      handleModal({
        isOpen: true,
        noHeader: true,
        modalSize: 'md',
        className: 'pm_deletion_popup promotion_examination_popup',
        contents: <AuditOutModal href={href} boolean={boolean} />,
        type: '',
      });
      return;
    }
    goToNavigation(href, {}, boolean);
  };

  const toggleMenu = (key: string) => {
    setOpenMenuKey((prev) => (prev === key ? null : key));
  };

  const isOpen = (key: string) => openMenuKey === key;

  const isCurrentPath = (targetPath: string) => location.pathname === `/${targetPath}`;

  return (
    <div
      ref={menuRef}
      className="nav-container"
      onClick={() => {
        if (!openMenu) setOpenMenu(true);
      }}
    >
      <div className="nav-top-box">
        <div
          className="pointer"
          onClick={() => {
            if (openMenu) handleGoToMyInfo();
          }}
        >
          <div
            className="prof_dp"
            style={{
              backgroundImage: `url(${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png)`,
            }}
          ></div>
          <div className="prof_info">
            <div className="line1">
              {postV1MySelect?.info?.G_MASTER_LAST_NM}
              {postV1MySelect?.info?.G_MASTER_FRST_NM}
            </div>
            <div className="line2"> {t('mypageLabel')} </div>
          </div>
        </div>
        <button
          className="btn btn-default btn_menu_toggle p-0"
          onClick={() => {
            setOpenMenu(false);
            console.log('close');
          }}
        >
          <img src={`${url}/assets/icons/icon_btn_menuclose.png`} alt="" />
        </button>
      </div>
      {/** 사이드 메뉴 닫혔을 때 상단 */}
      <div className="nav-infobox sm">
        {gymList?.length > 0 && (
          <img
            className="m-auto"
            src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`}
            alt=""
          />
        )}
      </div>
      {/** 사이드 메뉴 열렸을 때 상단 */}
      {/** 도장 개수가 2개 이상일 때 */}
      {gymList?.length >= 2 && (
        <div className="nav-infobox md" ref={infoboxRef}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div>
              <img
                className="m-auto mb-10px"
                src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`}
                alt=""
                width={50}
                height={50}
              />
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {openMenu ? gym?.gymName : ' '}
              </div>
            </div>
          </div>
          <div className="caption"> {t('selectGymLabel')} </div>
          <div className="navlist_scroller">
            <ul>
              {openMenu &&
                gymList
                  ?.filter((item: any) => item?.GYM_ID !== gym?.gymId) // 선택된 도장 제외
                  ?.map((item: any) => {
                    const isSelected = item?.GYM_ID === gym?.gymId;
                    return (
                      <li
                        onClick={() => handleModify(item.GYM_ID, item.GYM_NAME)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontSize: '18px',
                          color: isSelected ? '#2B73FB' : 'inherit', // 선택 시 텍스트 색상 변경
                          fontWeight: isSelected ? 'bold' : 'normal', // 선택 시 글씨 굵게
                        }}
                      >
                        {item.GYM_NAME}
                      </li>
                    );
                  })}
            </ul>
          </div>
          {openMenu && (
            <button className="btn btn-secondary w-100" onClick={handleAddStamp}>
              {t('newGymAdd')}
            </button>
          )}
        </div>
      )}
      {/** 도장 개수가 1개 일 때 */}
      {gymList?.length === 1 && (
        <div className="nav-infobox md" ref={infoboxRef}>
          <div>
            <div>
              <img
                className="m-auto mb-10px"
                src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`}
                alt=""
                width={50}
                height={50}
              />
              <div>{gymList?.[0]?.GYM_NAME}</div>
            </div>
          </div>
          {openMenu && (
            <button className="btn btn-secondary w-100" onClick={handleAddStamp}>
              {t('newGymAdd')}
            </button>
          )}
        </div>
      )}
      {/** 도장 개수가 0개 일 때 */}
      {gymList?.length === 0 && (
        <div className="nav-infobox md nopermission" ref={infoboxRef}>
          <div>
            {t('gym0Comment1')}
            <br />
            {t('gym0Comment2')}
          </div>
        </div>
      )}
      {/** 사범 / 관리자 계정일 때 (아직 미완)*/}

      {/* <div className="nav-infobox md nobtn">
                <div>
                    <div>
                        <img
                            className="m-auto mb-10px"
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`}
                            alt=""
                        />
                        <div>하나 태권도</div>
                    </div>
                </div>
                <button className="btn btn-secondary w-100">새로운 도장 추가</button>
            </div> */}
      {jwt?.auth === 'ROLE_MANAGER' ? (
        <div className="nav-list stamp" ref={innerDivRef}>
          {' '}
          {/** 사범 계정일 때 */}
        </div>
      ) : (
        <div className="nav-list stamp" ref={innerDivRef}>
          {' '}
          {/** 관장 계정일 때 */}
          <ul className="md">
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <>
                <li className={isOpen('dashboard') ? 'active' : ''} style={{ cursor: 'pointer' }}>
                  {' '}
                  {/** className={isOpen('dashboard') ? 'active' : ''} */}
                  <a
                    className="menu1a delete-background"
                    onClick={() => {
                      toggleMenu('dashboard');
                      handleGoToOtherPage('dashboard', false);
                    }}
                  >
                    {t('dashboardLabel2')}
                  </a>
                </li>
                <li className={isOpen('grade') ? 'active' : ''}>
                  <a className="menu1b" onClick={() => toggleMenu('grade')}>
                    {t('AuditLabel')}
                  </a>
                  {isOpen('grade') && (
                    <ul>
                      <li
                        className={
                          isCurrentPath('advancement_management/advancement/system/management')
                            ? 'active'
                            : ''
                        }
                      >
                        <a
                          onClick={() =>
                            handleGoToOtherPage(
                              'advancement_management/advancement/system/management',
                            )
                          }
                        >
                          {t('advancementSystemLabel')}
                        </a>
                      </li>
                      <li
                        className={
                          isCurrentPath('advancement_management/audit/standard/management')
                            ? 'active'
                            : ''
                        }
                      >
                        <a
                          onClick={() =>
                            handleGoToOtherPage('advancement_management/audit/standard/management')
                          }
                        >
                          {t('auditStandardLabel')}
                        </a>
                      </li>
                      <li
                        className={
                          isCurrentPath('advancement_management/advancement/schedule/management')
                            ? 'active'
                            : ''
                        }
                      >
                        <a
                          onClick={() =>
                            handleGoToOtherPage(
                              'advancement_management/advancement/schedule/management',
                            )
                          }
                        >
                          {t('advancementscheduleLabel')}
                        </a>
                      </li>
                      <li
                        className={
                          isCurrentPath('advancement_management/advancement/target/list')
                            ? 'active'
                            : ''
                        }
                      >
                        <a
                          onClick={() =>
                            handleGoToOtherPage('advancement_management/advancement/target/list')
                          }
                        >
                          {t('advancementTargetListLabel')}
                        </a>
                      </li>
                    </ul>
                  )}
                </li>
                <li className={isOpen('exam') ? 'active' : ''}>
                  <a className="menu1c" onClick={() => toggleMenu('exam')}>
                    {t('AuditLabel2')}
                  </a>
                  {isOpen('exam') && (
                    <ul>
                      <li
                        className={
                          isCurrentPath('advancement_audit/online/advancement/audit')
                            ? 'active'
                            : ''
                        }
                      >
                        <a
                          onClick={() =>
                            handleGoToOtherPage('advancement_audit/online/advancement/audit')
                          }
                        >
                          {t('onlineAuditLabel')}
                        </a>
                      </li>
                      <li
                        className={
                          isCurrentPath('advancement_audit/audit/result/management') ? 'active' : ''
                        }
                      >
                        <a
                          onClick={() =>
                            handleGoToOtherPage('advancement_audit/audit/result/management')
                          }
                        >
                          {t('auditResultManageLabel')}
                        </a>
                      </li>
                    </ul>
                  )}
                </li>
                <li className={isOpen('student') ? 'active' : ''} style={{ cursor: 'pointer' }}>
                  {' '}
                  {/** className={isOpen('student') ? 'active' : ''} */}
                  <a
                    className="menu1d delete-background"
                    onClick={() => {
                      toggleMenu('student');
                      handleGoToOtherPage('student/search');
                    }}
                  >
                    {t('studentLabel')}
                  </a>
                </li>
              </>
            )}
            <li className={isOpen('dojo') ? 'active' : ''}>
              <a className="menu1g" onClick={() => toggleMenu('dojo')}>
                {t('gymManageLabel')}
              </a>
              {isOpen('dojo') && (
                <ul>
                  <li
                    className={
                      isCurrentPath('register_stamp/start') ||
                        isCurrentPath('register_stamp/create') ||
                        isCurrentPath(`register_stamp/modify/${gym?.gymId}`)
                        ? 'active'
                        : ''
                    }
                  >
                    <a
                      onClick={() => {
                        if (gymList?.length === 0) {
                          handleGoToOtherPage('register_stamp/start');
                          return;
                        }
                        handleGoToOtherPage(`register_stamp/modify/${gym?.gymId}`);
                      }}
                    >
                      {t('gymInfoManageLabel')}
                    </a>
                  </li>
                  {/* 2차 개발범위라 영문선택시 안보이게 */}
                  {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && i18n.language === 'ko' &&
                    <li
                      className={
                        gymList?.length === 0 ? 'inactive' : isCurrentPath('register_stamp/training-fee-management') ? 'active' : ''
                      }
                    >
                      <a
                        onClick={() => {
                          goToNavigation('register_stamp/training-fee-management', {}, false);
                        }}
                        className={gymList?.length === 0 ? 'color_gray2' : undefined}>
                        {t('trainingFeeManageLabel')}
                      </a>
                    </li>
                  }
                  {/* 2차 개발범위라 영문선택시 안보이게 */}
                  {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && i18n.language === 'ko' &&
                    <li
                      className={
                        gymList?.length === 0
                          ? 'inactive'
                          : isCurrentPath('register_stamp/notice')
                            ? 'active'
                            : ''
                      }
                    >
                      <a
                        onClick={() => {
                          goToNavigation('register_stamp/notice', {}, false);
                        }}
                      >
                        {t('notificationLabel')}
                      </a>
                    </li>
                  }
                  {/* 2차 개발범위라 영문선택시 안보이게 */}
                  {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && i18n.language === 'ko' &&
                    <li
                      className={
                        gymList?.length === 0
                          ? 'inactive'
                          : isCurrentPath('register_stamp/student-inquiry')
                            ? 'active'
                            : ''
                      }
                    >
                      <a
                        onClick={() => {
                          goToNavigation('register_stamp/student-inquiry', {}, false);
                        }}
                      >
                        {t('studentInquiryLabel')}
                      </a>
                    </li>
                  }
                </ul>
              )}
            </li>
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <li className={isOpen('master') ? 'active' : ''}>
                {' '}
                {/** className={isOpen('master') ? 'active' : ''} */}
                <a
                  className="menu1e delete-background"
                  onClick={() => {
                    toggleMenu('master');
                    handleGoToOtherPage('account', false);
                  }}
                >
                  {t('accountLabel')}
                </a>
              </li>
            )}

            {/** 서비스 관리 (아예 없다? 안 보임) */}
            {gymList?.length > 0 &&
              <li className={gymList?.length === 0 ? 'inactive' : isOpen('service') ? 'active' : ''}>
                <a
                  className={
                    gymList?.length === 0 || !localStorage.getItem('t-nectGym')
                      ? 'menu1f color_gray2'
                      : 'menu1f'
                  }
                  onClick={() => {
                    if (gymList?.length > 0 && localStorage.getItem('t-nectGym')) {
                      toggleMenu('service');
                    }
                  }}
                >
                  {t('serviceManage')}
                </a>
                {isOpen('service') && (
                  <ul>
                    <li className={isCurrentPath('service/apply') ? 'active' : ''}>
                      <a onClick={() => handleGoToOtherPage('service/apply')}> {t('serviceApplyLabel')} </a>
                    </li>
                    {/* 2차 개발범위라 영문선택시 안보이게 */}
                    {
                      i18n.language === 'ko' &&
                      <li className={isCurrentPath('service/inquiry') ? 'active' : ''}>
                        <a onClick={() => handleGoToOtherPage('service/inquiry')}> {t('serviceInquiryLabel')} </a>
                      </li>
                    }
                  </ul>
                )}
              </li>}
          </ul>
          <ul className="sm">
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <li>
                {' '}
                {/** <li className={isOpen('dashboard') ? 'active' : ''}> */}
                <a className="menu1a" href="javascript:void(0)"></a>
              </li>
            )}
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <li className={isOpen('grade') ? 'active' : ''}>
                <a className="menu1b" href="javascript:void(0)"></a>
              </li>
            )}
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <li className={isOpen('exam') ? 'active' : ''}>
                <a className="menu1c" href="javascript:void(0)"></a>
              </li>
            )}
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <li>
                {' '}
                {/** <li className={isOpen('student') ? 'active' : ''}> */}
                <a className="menu1d" href="javascript:void(0)"></a>
              </li>
            )}
            <li className={isOpen('dojo') ? 'active' : ''}>
              <a className="menu1g" href="javascript:void(0)"></a>
            </li>
            {gymList?.length > 0 && gym?.gym_srvc_stts === 'C' && (
              <li>
                {' '}
                {/** <li className={isOpen('master') ? 'active' : ''}> */}
                <a className="menu1e" href="javascript:void(0)"></a>
              </li>
            )}
            {gymList?.length > 0 &&
              <li className={isOpen('service') ? 'active' : ''}>
                <a className="menu1f" href="javascript:void(0)"></a>
              </li>
            }
            {/* <li className={gymList?.length === 0 ? 'inactive' : isOpen('service') ? 'active' : ''}>
              <a className="menu1f" href="javascript:void(0)"></a>
            </li> */}
          </ul>
        </div>
      )}

      <div
        className="btm_logout"
        onClick={() => {
          if (openMenu) handleLogout();
        }}
      >
        <a style={{ color: '#F86B6B', cursor: 'pointer' }}>
          <img className="me-10px" src={`${url}/assets/icons/icon_logout.png`} alt="" />
          <span> {t('logoutButt')} </span>
        </a>
      </div>
    </div>
  );
};

export default Menu;
