import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../state';
import { getMenuAdminGroups, getMenuGroups } from '../utils/menuGroups'; // ← 수정된 경로로 import
import useGoToNavigation from '../hooks/useGoToNavigation';
import type { Location } from 'react-router-dom';
import { useModal } from '../hooks/useModal';
import AuditOutModal from '../mod/AuditOutModal';
import { useTranslation } from 'react-i18next';
import { usePostV1GymAdmSelect } from '../../hooks/account/usePostV1GymAdmSelect';
import { useEffect, useState } from 'react';

const AdminHeader = ({ location }: { location: Location }) => {
    const jwt = useAtomValue(jwtInfo);
    const { t, i18n } = useTranslation();
    const { handleModal } = useModal();
    const { goToNavigation } = useGoToNavigation();
    const gym = useAtomValue(gymInfo);
    const { data: postV1MyAdmSelect } = usePostV1GymAdmSelect({
        g_master_id: jwt?.sub || '',
        gym_id: localStorage.getItem('t-nectGym') || '',
        gym_adm_id: localStorage.getItem('t-nectAdm') || '',
    });
    const [authList, setAuthList] = useState<string[]>([]); // 관리자 / 사범 권한 카테고리 모음

    const menuAdminGroups = getMenuAdminGroups(gym?.gymId ?? ''); // 여기서 gymId 전달

    const matchedGroup = menuAdminGroups.find((group) => group.match(location.pathname));

    const menuItems = matchedGroup?.items ?? [];

    useEffect(() => {
        if (!postV1MyAdmSelect) return;
        setAuthList(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_MENU.split(",") || []);
    }, [postV1MyAdmSelect])

    const handleGoToOtherPage = (href: string) => {
        if (location.pathname.includes('advancement_audit/advancement/audit/progress')) {
            handleModal({
                isOpen: true,
                noHeader: true,
                modalSize: 'md',
                className: 'pm_deletion_popup promotion_examination_popup',
                contents: <AuditOutModal href={href} />,
                type: '',
            })
            return;
        }
        goToNavigation(href, {}, false);
    };

    return (
        <div className="header-container">
            <ul className="top_menu">
                {menuItems.map((item, index) => {
                    const currentPath = location.pathname.replace(/^\//, '');
                    const isActive =
                        currentPath === item.href ||
                        item.activePaths?.some((path) => currentPath.startsWith(path));

                    if ((!gym || gym.gym_srvc_stts !== 'C') && location.pathname.startsWith('/register_stamp') && (item.href === 'register_stamp/notice' || item.href === 'register_stamp/student-inquiry' || item.href === 'register_stamp/training-fee-management')) {
                        // 완전 아무것도 없을 때, 상태가 C 가 아닐 때 만든 조건문 -> 사실 이렇게 하드코딩 하면 안됩니다만 빠른 조건 처리를 위해 처리
                        return null;
                    }
                    if (!authList.includes(item.key ?? '')) return null;
                    // 2차 개발범위라 영문선택시 안보이게
                    if (
                        i18n.language === 'en' &&
                        (
                            item.label === 'serviceInquiryLabel' ||
                            item.label === 'trainingFeeManageLabel' ||
                            item.label === 'notificationLabel' ||
                            item.label === 'studentInquiryLabel'
                        )
                    ) {
                        return null;
                    }


                    return (
                        <li
                            key={`${item.href}-${index}`}
                            className={`pointer ${isActive ? 'active' : ''}`}
                        >
                            <a
                                onClick={() => {
                                    if (item.href !== '#') handleGoToOtherPage(item.href);
                                }}
                            >
                                {t(item.label)}
                            </a>
                        </li>
                    );
                })}
            </ul>
            <button className="use_guide_btn">
                <span>이용 가이드</span>
                <div className="guide_icon_area"></div>
            </button>
        </div>
    );
};

export default AdminHeader;