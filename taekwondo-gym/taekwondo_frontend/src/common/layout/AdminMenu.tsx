import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { gymInfo, jwtInfo, showToastAtom } from '../state';
import type { Location } from 'react-router-dom';
import { getGym } from '../utils/getGym';
import {
    defaultGetV1GymGymInfoImageViewApiForm,
    GetV1GymGymInfoImageViewApiForm,
} from '../../interface/stamp_admin_management';
import { useGetV1GymGymInfoImageViewLogo } from '../../hooks/stamp_admin_management/useGetV1GymGymInfoImageView';
import { useModal } from '../hooks/useModal';
import CommonModal from '../mod/CommonModal';
import AuditOutModal from '../mod/AuditOutModal';
import { useTranslation } from 'react-i18next';
import { usePostV1GymSelect } from '../../hooks/stamp_admin_management/usePostV1GymSelect';
import { usePostV1GymAdmSelect } from '../../hooks/account/usePostV1GymAdmSelect';
import { useGetV1GymAdmPhotoViewOne } from '../../hooks/account/useGetV1GymAdmPhotoViewOne';
import { useQueryClient } from '@tanstack/react-query';

const url = import.meta.env.VITE_URL_PATH;

interface GymInfo {
    gymId: string;
    gymName: string;
    gym_srvc_stts?: string;
}

const pathPermissionMap: { [key: string]: string } = {
    'dashboard': '1',
    'advancement_management/advancement/system/management': '2',
    'advancement_management/audit/standard/management': '3',
    'advancement_management/advancement/schedule/management': '4',
    'advancement_management/advancement/target/list': '5',
    'advancement_audit/online/advancement/audit': '6',
    'advancement_audit/audit/result/management': '7',
    'student/search': '8',
    'register_stamp/modify': '9',
    'register_stamp/create': '9',
    'register_stamp/start': '9',
    'register_stamp/training-fee-management': '10',
    'register_stamp/notice': '11',
    'register_stamp/student-inquiry': '12',
    'account': '13',
    'service/apply': '14',
    'service/inquiry': '15',
};

const AdminMenu = ({ location }: { location: Location }) => {
    const { t, i18n } = useTranslation();
    const jwt = useAtomValue(jwtInfo);
    const queryClient = useQueryClient();
    const showToast = useSetAtom(showToastAtom);
    const { handleModal } = useModal();
    const { goToNavigation } = useGoToNavigation();
    const menuRef = useRef<HTMLDivElement>(null);
    const [openMenu, setOpenMenu] = useState<boolean>(true);
    const [, setGymAtom] = useAtom(gymInfo);
    const [gym, setGym] = useState<GymInfo | null>(getGym());
    const [authList, setAuthList] = useState<string[]>([]); // 관리자 / 사범 권한 카테고리 모음
    const { data: postV1MyAdmSelect } = usePostV1GymAdmSelect({
        g_master_id: jwt?.sub || '',
        gym_id: localStorage.getItem('t-nectGym') || '',
        gym_adm_id: localStorage.getItem('t-nectAdm') || '',
    });
    const { data: postV1GymSelect } = usePostV1GymSelect({
        g_master_id: jwt?.sub || '',
        gym_id: localStorage.getItem('t-nectGym'),
    });
    const { data: getV1GymAdmPhotoViewOne } = useGetV1GymAdmPhotoViewOne({
        gym_adm_id: localStorage.getItem('t-nectAdm') || '',
        gym_id: gym?.gymId || '',
        gym_adm_img: postV1MyAdmSelect?.info?.[0]?.GYM_ADM_IMG || null,
    });
    const [gymInfoImage, setGymInfoImage] = useState<GetV1GymGymInfoImageViewApiForm>({
        ...defaultGetV1GymGymInfoImageViewApiForm,
        gym_id: localStorage.getItem('t-nectGym') || null,
        g_master_id: jwt?.sub || null,
        gym_img_gbn: 'A'
    });
    const { data: getV1GymGymInfoImageViewLogo } = useGetV1GymGymInfoImageViewLogo(gymInfoImage);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null); // 미리보기용 상태 추가
    const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);

    // 상단 infoBox 높이 계산해서 하단 nav height값 설정
    const infoboxRef = useRef<HTMLDivElement>(null);
    const innerDivRef = useRef<HTMLDivElement>(null);

    const [profileImage, setProfileImage] = useState("");

    const handleNaga = () => {
        showToast({
            string: '접근 권한이 없는 계정입니다. 다른 관리자 / 사범 계정으로 로그인해주세요.',
            type: 1
        })
        goToNavigation('intro', {}, true);
    }

    useEffect(() => {
        // authList가 아직 준비 안 됐으면 아무 것도 하지 않음
        if (!location?.pathname || authList.length === 0) return;

        console.log("권한 체크 실행:", authList);

        const matched = Object.entries(pathPermissionMap).find(([path]) =>
            location.pathname.includes(path)
        );

        if (matched) {
            const requiredPermission = matched[1];
            if (!authList.includes(requiredPermission)) {
                handleNaga();
            }
        }
    }, [location?.pathname, authList]);

    useEffect(() => {
        if (getV1GymAdmPhotoViewOne) {
            const objectUrl = URL.createObjectURL(getV1GymAdmPhotoViewOne);
            setProfileImage(objectUrl);

            // 메모리 누수 방지
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setProfileImage(
                `${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`
            );
        }
    }, [getV1GymAdmPhotoViewOne]);

    useEffect(() => {
        if (!postV1MyAdmSelect?.info?.[0]) return;
        const newAuthList = postV1MyAdmSelect.info[0].GYM_ADM_MENU.split(",");
        setAuthList(newAuthList);
    }, [postV1MyAdmSelect]);

    useEffect(() => {
        if (!postV1GymSelect) return;
        setGym({
            gymId: postV1GymSelect?.data?.info?.gym_id,
            gymName: postV1GymSelect?.data?.info?.gym_name,
            gym_srvc_stts: postV1GymSelect?.data?.info?.gym_srvc_stts,
        });
        setGymAtom({
            gymId: postV1GymSelect?.data?.info?.gym_id,
            gymName: postV1GymSelect?.data?.info?.gym_name,
            gym_srvc_stts: postV1GymSelect?.data?.info?.gym_srvc_stts,
        });
    }, [postV1GymSelect]);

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
                    callback={() => {
                        handleGoToOtherPage('intro');
                    }}
                />
            ),
            type: '',
            depth: 1
        });
    };

    const handleGoToMyInfo = () => handleGoToOtherPage('my_info/admin');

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
                            backgroundImage: `url(${profileImage})`
                        }}
                    ></div>
                    <div className="prof_info">
                        <div className="line1">
                            {postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM}
                            {postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM}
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
                {gym && (
                    <img
                        className="m-auto"
                        src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`}
                        alt=""
                    />
                )}
            </div>
            {/** 도장 개수가 1개 일 때 */}
            {gym && (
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
                            <div>{gym?.gymName}</div>
                        </div>
                    </div>
                    {/* {openMenu && (
                        <button className="btn btn-secondary w-100" >
                            {t('newGymAdd')}
                        </button>
                    )} */}
                </div>
            )}
            <div className="nav-list stamp" ref={innerDivRef}>
                {' '}
                <ul className="md">
                    {gym?.gym_srvc_stts === 'C' && (
                        <>
                            {authList.includes("1") && (
                                <li
                                    className={isOpen("dashboard") ? "active" : ""}
                                    style={{ cursor: "pointer" }}
                                >
                                    <a
                                        className="menu1a delete-background"
                                        onClick={() => {
                                            toggleMenu("dashboard");
                                            handleGoToOtherPage("dashboard", false);
                                        }}
                                    >
                                        {t("dashboardLabel2")}
                                    </a>
                                </li>
                            )}
                            {(authList.includes("2") || authList.includes("3") || authList.includes("4") || authList.includes("5")) && (
                                <li className={isOpen('grade') ? 'active' : ''}>
                                    <a className="menu1b" onClick={() => toggleMenu('grade')}>
                                        {t('AuditLabel')}
                                    </a>
                                    {isOpen('grade') && (
                                        <ul>
                                            {
                                                authList.includes("2") &&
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
                                            }
                                            {
                                                authList.includes("3") &&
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
                                            }
                                            {
                                                authList.includes("4") &&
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
                                            }
                                            {
                                                authList.includes("5") &&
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
                                            }
                                        </ul>
                                    )}
                                </li>)
                            }
                            {(authList.includes("6") || authList.includes("7")) && (
                                <li className={isOpen('exam') ? 'active' : ''}>
                                    <a className="menu1c" onClick={() => toggleMenu('exam')}>
                                        {t('AuditLabel2')}
                                    </a>
                                    {isOpen('exam') && (
                                        <ul>
                                            {authList.includes("6") &&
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
                                            }
                                            {authList.includes("6") &&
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
                                            }
                                        </ul>
                                    )}
                                </li>
                            )}
                            {authList.includes("8") &&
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
                            }
                        </>
                    )}
                    {(authList.includes("9") || authList.includes("10") || authList.includes("11") || authList.includes("12")) && (
                        <li className={isOpen('dojo') ? 'active' : ''}>
                            <a className="menu1g" onClick={() => toggleMenu('dojo')}>
                                {t('gymManageLabel')}
                            </a>
                            {isOpen('dojo') && (
                                <ul>
                                    {authList.includes("9") &&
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
                                                    handleGoToOtherPage(`register_stamp/modify/${gym?.gymId}`);
                                                }}
                                            >
                                                {t('gymInfoManageLabel')}
                                            </a>
                                        </li>
                                    }
                                    {authList.includes("10") &&
                                        <li
                                            className={
                                                !gym ? 'inactive' : isCurrentPath('register_stamp/training-fee-management') ? 'active' : ''
                                            }
                                        >
                                            <a
                                                onClick={() => {
                                                    goToNavigation('register_stamp/training-fee-management', {}, false);
                                                }}
                                                className={!gym ? 'color_gray2' : undefined}>
                                                {t('trainingFeeManageLabel')}
                                            </a>
                                        </li>
                                    }
                                    {authList.includes("11") &&
                                        <li
                                            className={
                                                !gym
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
                                    {authList.includes("12") &&
                                        <li
                                            className={
                                                !gym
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
                    )}
                    {authList.includes("13") &&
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
                    }

                    {/** 서비스 관리 (아예 없다? 안 보임) */}
                    {(authList.includes("14") || authList.includes("15")) &&
                        <li className={!gym ? 'inactive' : isOpen('service') ? 'active' : ''}>
                            <a
                                className={
                                    !gym || !localStorage.getItem('t-nectGym')
                                        ? 'menu1f color_gray2'
                                        : 'menu1f'
                                }
                                onClick={() => {
                                    if (gym && localStorage.getItem('t-nectGym')) {
                                        toggleMenu('service');
                                    }
                                }}
                            >
                                {t('serviceManage')}
                            </a>
                            {isOpen('service') && (
                                <ul>
                                    {authList.includes("14") &&
                                        <li className={isCurrentPath('service/apply') ? 'active' : ''}>
                                            <a onClick={() => handleGoToOtherPage('service/apply')}> {t('serviceApplyLabel')} </a>
                                        </li>
                                    }
                                    {authList.includes("15") &&
                                        <li className={isCurrentPath('service/inquiry') ? 'active' : ''}>
                                            <a onClick={() => handleGoToOtherPage('service/inquiry')}> {t('serviceInquiryLabel')} </a>
                                        </li>
                                    }
                                </ul>
                            )}
                        </li>
                    }
                </ul>
                <ul className="sm">
                    {authList.includes("1") && (
                        <li>
                            {' '}
                            {/** <li className={isOpen('dashboard') ? 'active' : ''}> */}
                            <a className="menu1a" href="javascript:void(0)"></a>
                        </li>
                    )}
                    {(authList.includes("2") || authList.includes("3") || authList.includes("4") || authList.includes("5")) && (
                        <li className={isOpen('grade') ? 'active' : ''}>
                            <a className="menu1b" href="javascript:void(0)"></a>
                        </li>
                    )}
                    {(authList.includes("6") || authList.includes("7")) && (
                        <li className={isOpen('exam') ? 'active' : ''}>
                            <a className="menu1c" href="javascript:void(0)"></a>
                        </li>
                    )}
                    {authList.includes("8") &&
                        <li>
                            {' '}
                            {/** <li className={isOpen('student') ? 'active' : ''}> */}
                            <a className="menu1d" href="javascript:void(0)"></a>
                        </li>
                    }
                    {(authList.includes("9") || authList.includes("10") || authList.includes("11") || authList.includes("12")) && (
                        <li className={isOpen('dojo') ? 'active' : ''}>
                            <a className="menu1g" href="javascript:void(0)"></a>
                        </li>
                    )}
                    {authList.includes("13") &&
                        <li>
                            {' '}
                            {/** <li className={isOpen('master') ? 'active' : ''}> */}
                            <a className="menu1e" href="javascript:void(0)"></a>
                        </li>
                    }
                    {(authList.includes("14") || authList.includes("15")) &&
                        <li className={isOpen('service') ? 'active' : ''}>
                            <a className="menu1f" href="javascript:void(0)"></a>
                        </li>
                    }
                    {/* <li className={gymList?.length === 0 ? 'inactive' : isOpen('service') ? 'active' : ''}>
              <a className="menu1f" href="javascript:void(0)"></a>
            </li> */}
                </ul>
            </div>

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

export default AdminMenu;
