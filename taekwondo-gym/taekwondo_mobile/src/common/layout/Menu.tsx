import { useAtom, useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import useGoToNavigation from "../hooks/useGoToNavigation";
import { gymInfo, jwtInfo } from "../state";
import { usePostV1MySelect } from "../../hooks/master_management/usePostV1MySelect";
import { parseJsonData } from "../utils/parseJsonData";
import type { Location } from "react-router-dom";
import { getGym } from "../utils/getGym";
import { defaultGetV1GymGymInfoImageViewApiForm, GetV1GymGymInfoImageViewApiForm } from "../../interface/stamp_admin_management";
import { useGetV1GymGymInfoImageViewLogo } from "../../hooks/stamp_admin_management/useGetV1GymGymInfoImageView";
import axios from "axios";

const url = import.meta.env.VITE_URL_PATH;

interface GymInfo {
    gymId: string;
    gymName: string;
}

const Menu = ({ location }: { location: Location }) => {
    const jwt = useAtomValue(jwtInfo);
    const email = localStorage.getItem('t-nectEmail');
    const [openMenu, setOpenMenu] = useState<boolean>(true);
    const [, setGymAtom] = useAtom(gymInfo);
    const [gym, setGym] = useState<GymInfo | null>(getGym());
    const { data: postV1MySelect } = usePostV1MySelect({
        g_master_id: jwt?.sub || null,
        g_master_eml: email || null
    });
    const [gymInfoImage, setGymInfoImage] = useState<GetV1GymGymInfoImageViewApiForm>({ ...defaultGetV1GymGymInfoImageViewApiForm, g_master_id: jwt?.sub || null });
    const { data: getV1GymGymInfoImageViewLogo } = useGetV1GymGymInfoImageViewLogo(gymInfoImage);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null); // 미리보기용 상태 추가
    const [gymList, setGymList] = useState<any>([]);
    const { goToNavigation } = useGoToNavigation();
    const [openMenus, setOpenMenus] = useState<string[]>([]); // 변경: 배열로 상태 관리

    useEffect(() => {
        console.log("isOpen=" + openMenu);
        let el = document.getElementById("main-container");
        let page = document.getElementById("page_container");
        if (!openMenu) {
            // el?.setAttribute("class", "main-container full");
            page?.setAttribute("class", "bootstrap_wrapper full");
        } else {
            // el?.setAttribute("class", "main-container");
            page?.setAttribute("class", "bootstrap_wrapper");
        }
    }, [openMenu]);

    useEffect(() => {
        if (gym?.gymId && jwt?.sub) {
            setGymInfoImage({
                ...defaultGetV1GymGymInfoImageViewApiForm,
                gym_id: gym?.gymId,
                g_master_id: jwt?.sub,
            });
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

    useEffect(() => {
        if (postV1MySelect && jwt && email) {
            const parsed = parseJsonData(postV1MySelect?.info?.GYM_LIST, [
                "GYM_ID",
                "GYM_NAME",
                "GYM_BIZ_REG",
                "GYM_SRVC_STTS",
            ]);
            setGymList(parsed);

            // URL 분석
            const pathname = location.pathname;
            const match = pathname.match(/\/register_stamp\/modify\/([^/]+)/);
            const gymIdFromUrl = match?.[1];

            if (gymIdFromUrl && parsed?.length > 0) {
                const matchedGym = parsed.find((gym: any) => gym.GYM_ID === gymIdFromUrl);
                if (matchedGym) {
                    const gymData = {
                        gymId: String(matchedGym.GYM_ID),
                        gymName: String(matchedGym.GYM_NAME)
                    }
                    localStorage.setItem('t-nectGym', JSON.stringify(gymData));
                    setGym(gymData);
                    setGymAtom(gymData);
                    return;
                }
            }
        }
    }, [postV1MySelect, jwt, email, location.pathname]); // location.pathname 추가

    const handleLogout = () => goToNavigation('intro', {}, true);

    const handleModify = (gymId: string, gymName: string) => {
        const gymData = {
            gymId: gymId,
            gymName: gymName
        };
        localStorage.setItem('t-nectGym', JSON.stringify(gymData));
        setGym(gymData);
        setGymAtom(gymData);
        // 새 창 또는 새 탭에서 열기
        const newUrl = `${import.meta.env.VITE_URL_PATH}/register_stamp/modify/${gymId}`;
        window.open(newUrl, '_blank');
    };

    const handleAddStamp = () => goToNavigation('register_stamp/create', {}, false);

    const toggleMenu = (key: string) => {
        setOpenMenus(prev =>
            prev.includes(key)
                ? prev.filter(k => k !== key) // 이미 열려 있으면 닫기
                : [...prev, key] // 없으면 열기
        );
    };

    const isOpen = (key: string) => openMenus.includes(key);

    const hasGymSelected = () => {
        return gymList?.length > 0 && !!localStorage.getItem('t-nectGym');
    };

    return (
        <div className="nav-container" onClick={() => { if (!openMenu) { setOpenMenu(true); } }}>
            <div className="nav-top-box">
                <div>
                    <div className="prof_dp" style={{ backgroundImage: `url(${url}/assets/icons/prof_dp.png)` }}></div>
                    <div className="prof_info">
                        <div className="line1">{postV1MySelect?.info?.G_MASTER_LAST_NM}{postV1MySelect?.info?.G_MASTER_FRST_NM}</div>
                        <div className="line2">마이페이지</div>
                    </div>
                </div>
                <button className="btn btn-default btn_menu_toggle p-0" onClick={() => { setOpenMenu(false); console.log("close") }}>
                    <img src={`${url}/assets/icons/icon_btn_menuclose.png`} alt="" />
                </button>
            </div>
            <div className="nav-infobox sm">
                <img className="m-auto" src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`} alt="" />
            </div>
            <div className="nav-infobox md">
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    {gymList?.length !== 0 ? <>
                        <div>
                            <img className="m-auto mb-10px" src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`} alt="" width={50} height={50} />
                            <div style={{ display: 'flex', justifyContent: 'center' }}>{openMenu ? gym?.gymName : ' '} {openMenu && gym?.gymName ? '태권도' : ''}</div>
                        </div>
                        {/* <button className="btn btn-default btn_menu_toggle p-0">
                        <img src={`${url}/assets/icons/btn_menu2.png`} alt="" />
                    </button> */}
                    </> :
                        <span>
                            도장 관리에서 도장정보를 등록해주세요.
                        </span>
                    }
                </div>
                <div className="caption">관리할 도장을 선택해주세요</div>
                <div className="navlist_scroller">
                    <ul>
                        {openMenu && gymList?.map((item: any) => {
                            const isSelected = item?.GYM_ID === gym?.gymId;
                            return (
                                <li onClick={() => handleModify(item.GYM_ID, item.GYM_NAME)} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    fontSize: '18px',
                                    color: isSelected ? '#2B73FB' : 'inherit',         // 선택 시 텍스트 색상 변경
                                    fontWeight: isSelected ? 'bold' : 'normal',        // 선택 시 글씨 굵게
                                }}>
                                    {item.GYM_NAME} 태권도
                                </li>
                            )
                        })}
                    </ul>
                </div>
                {gymList?.length !== 0 && openMenu && (
                    <button className="btn btn-secondary w-100" onClick={handleAddStamp}>새로운 도장 추가</button>
                )}
            </div>
            <div className="nav-list">
                <ul className="md">
                    {hasGymSelected() && (
                        <>
                            <li style={{ cursor: 'pointer' }}> {/** className={isOpen('dashboard') ? 'active' : ''} */}
                                <a className="menu1a delete-background" onClick={() => { toggleMenu('dashboard'); goToNavigation('dashboard', {}, false) }}>대시보드</a>
                            </li>
                            <li className={isOpen('grade') ? 'active' : ''}>
                                <a className="menu1b" href="#" onClick={() => toggleMenu('grade')}>승급 관리</a>
                                {isOpen('grade') && (
                                    <ul>
                                        <li><a onClick={() => goToNavigation('advancement_management/advancement/system/management', {}, false)}>승급 체계 관리</a></li>
                                        <li><a onClick={() => goToNavigation('advancement_management/audit/standard/management', {}, false)}>심사 기준 관리</a></li>
                                        <li><a onClick={() => goToNavigation('advancement_management/advancement/schedule/management', {}, false)}>승급 일정 관리</a></li>
                                        <li><a onClick={() => goToNavigation('advancement_management/advancement/target/list', {}, false)}>승급 대상 리스트</a></li>
                                    </ul>
                                )}
                            </li>
                            <li className={isOpen('exam') ? 'active' : ''}>
                                <a className="menu1c" href="#" onClick={() => toggleMenu('exam')}>승급 심사</a>
                                {isOpen('exam') && (
                                    <ul>
                                        <li><a href="#">온라인 승급 심사</a></li>
                                        <li><a href="#">심사 결과 관리</a></li>
                                    </ul>
                                )}
                            </li>
                            <li style={{ cursor: 'pointer' }}> {/** className={isOpen('student') ? 'active' : ''} */}
                                <a className="menu1d delete-background" onClick={() => { toggleMenu('student'); goToNavigation('student/search', {}, false) }}>수련생 관리</a>
                            </li>
                        </>
                    )}
                    <li className={isOpen('dojo') ? 'active' : ''}>
                        <a className="menu1g" href="#" onClick={() => toggleMenu('dojo')}>도장 관리</a>
                        {isOpen('dojo') && (
                            <ul>
                                <li><a onClick={() => goToNavigation('register_stamp/start', {}, false)}>도장 정보 관리</a></li>
                                <li className={!hasGymSelected() ? 'inactive' : isOpen('service') ? 'active' : ''}><a href="#" className={gymList?.length === 0 ? 'color_gray2' : undefined}>수련비 관리</a></li>
                                <li className={!hasGymSelected() ? 'inactive' : isOpen('service') ? 'active' : ''}><a href="#" className={gymList?.length === 0 ? 'color_gray2' : undefined}>공지 및 알림</a></li>
                                <li className={!hasGymSelected() ? 'inactive' : isOpen('service') ? 'active' : ''}><a href="#" className={gymList?.length === 0 ? 'color_gray2' : undefined}>수련생 문의</a></li>
                            </ul>
                        )}
                    </li>
                    {hasGymSelected() && (
                        <li> {/** className={isOpen('master') ? 'active' : ''} */}
                            <a className="menu1e delete-background" href="#" onClick={() => toggleMenu('master')}>사범 관리</a>
                        </li>
                    )}
                    <li className={!hasGymSelected() ? 'inactive' : isOpen('service') ? 'active' : ''}>
                        <a className={gymList?.length === 0 || !localStorage.getItem('t-nectGym') ? 'menu1f color_gray2' : 'menu1f'} href="#" onClick={() => {
                            if (gymList?.length > 0 && localStorage.getItem('t-nectGym')) {
                                toggleMenu('service');
                            }
                        }}>서비스 관리</a>
                        {isOpen('service') && (
                            <ul>
                                <li><a onClick={() => goToNavigation('service/apply', {}, false)}>서비스 신청</a></li>
                                <li><a href="#">서비스 이용 문의</a></li>
                            </ul>
                        )}
                    </li>
                </ul>
                <ul className="sm">
                    {hasGymSelected() &&
                        <li> {/** <li className={isOpen('dashboard') ? 'active' : ''}> */}
                            <a className="menu1a" href="javascript:void(0)"></a>
                        </li>
                    }
                    {hasGymSelected() &&
                        <li className={isOpen('grade') ? 'active' : ''}>
                            <a className="menu1b" href="javascript:void(0)"></a>
                        </li>
                    }
                    {hasGymSelected() &&
                        <li className={isOpen('exam') ? 'active' : ''}>
                            <a className="menu1c" href="javascript:void(0)"></a>
                        </li>
                    }
                    {hasGymSelected() &&
                        <li> {/** <li className={isOpen('student') ? 'active' : ''}> */}
                            <a className="menu1d" href="javascript:void(0)"></a>
                        </li>
                    }
                    <li className={isOpen('dojo') ? 'active' : ''}>
                        <a className="menu1g" href="javascript:void(0)"></a>
                    </li>
                    {hasGymSelected() &&
                        <li> {/** <li className={isOpen('master') ? 'active' : ''}> */}
                            <a className="menu1e" href="javascript:void(0)"></a>
                        </li>
                    }
                    <li className={!hasGymSelected() ? 'inactive' : isOpen('service') ? 'active' : ''}>
                        <a className="menu1f" href="javascript:void(0)"></a>
                    </li>
                </ul>
            </div>
            <div className="btm_logout" >
                <a style={{ color: '#F86B6B', cursor: 'pointer' }} onClick={handleLogout}>
                    <img className="me-10px" src={`${url}/assets/icons/icon_logout.png`} alt="" /><span>로그아웃</span>
                </a>
            </div>
        </div>
    );
};

export default Menu;
