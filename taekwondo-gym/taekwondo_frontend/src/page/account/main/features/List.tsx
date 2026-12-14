import { useState } from "react";
import { PostV1GymAdmSelectForm, PostV1GymAdmSelectFormItem } from "../../../../interface/account";
import { useModal } from "../../../../common/hooks/useModal";
import AdminDetail from "../mod/AdminDetail";
import KakaoSmsModal from "../mod/KakaoSmsModal";
import AdminCreate from "../mod/AdminCreate";
import { useTranslation } from 'react-i18next';
import { bl } from "@fullcalendar/core/internal-common";

const List = ({ data, photoQueries = [] }: { data: PostV1GymAdmSelectForm, photoQueries: any[] }) => {

    const { t } = useTranslation();

    const { handleModal } = useModal();
    const [test, setTest] = useState(1); // 상태를 확인할 수 없는데, 확인하면 반영되는 부분

    const handleDetail = (item: PostV1GymAdmSelectFormItem) => {
        const query = photoQueries.find(
            (q: any) => q.gym_adm_id === item.GYM_ADM_ID
        );
        const blobUrl = query?.data?.blob ? URL.createObjectURL(query.data.blob) : undefined;
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'xl',
            className: 'custom_poup_main register_administrator_popup_main',
            contents: <AdminDetail data={item} imgUrl={blobUrl} />,
            type: '',
            depth: 1
        });
    }

    const handleCreate = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'xl',
            className: 'custom_poup_main register_administrator_popup_main',
            contents: <AdminCreate />,
            type: '',
            depth: 1
        });
    }

    const handleKakao = (item: PostV1GymAdmSelectFormItem) => { // 카카오톡 공유 로직
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'lg',
            className: 'pm_deletion_popup account_management_popup',
            contents: <KakaoSmsModal type="kakao" item={item} />,
            type: '',
            depth: 1
        })
    }

    const handleSms = (item: PostV1GymAdmSelectFormItem) => { // SMS 공유 로직
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'lg',
            className: 'pm_deletion_popup account_management_popup',
            contents: <KakaoSmsModal type="sms" item={item} />,
            type: '',
            depth: 1
        })
    }

    return (
        <>
            {data?.info?.length > 0 ? (
                <div className="account_management_content" >
                    <div className="teacher_administrator_list">
                        <div className="teacher_administrator_list_inner">
                            <ul>

                                {data?.info?.map((item, index) => {
                                    const query = photoQueries.find(
                                        (q: any) => q.gym_adm_id === item.GYM_ADM_ID
                                    );
                                    const blobUrl = query?.data?.blob ? URL.createObjectURL(query.data.blob) : undefined;
                                    return <>
                                        <li key={index} className="pointer">
                                            <div className={`teacher_administrator_list_box ${test === 0 ? 'overlay_box_main' : ''}`} onClick={() => handleDetail(item)}>
                                                <div className="ta_list_box_header">
                                                    <div className="ta_list_box_header_left">
                                                        <div className="ta_list_box_img">
                                                            {blobUrl ? (<img alt="" src={blobUrl} />) : <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                                            />}
                                                        </div>
                                                        <div className="ta_list_box_header_text">
                                                            {/* <strong>{item.GYM_ADM_NM}</strong> */}
                                                            <span>{item.GYM_ADM_LOGIN_ID}</span>
                                                        </div>
                                                    </div>
                                                    <div className="ta_list_box_header_right">
                                                        <div className="contact_social_icon_li">
                                                            <div className="contact_social_icon" >
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                                    className="pointer"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleKakao(item);
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="contact_social_icon_li">
                                                            <div className="contact_social_icon">
                                                                <img
                                                                    alt=""
                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                                    className="pointer"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleSms(item);
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="ta_list_box_body">
                                                    <div className="ta_list_box_body_list">
                                                        <div className="ta_list_box_body_list_li">
                                                            <div className="ta_list_box_body_list_text">
                                                                <span>{t('dan')}</span>
                                                                <strong>{item.GYM_ADM_DAN}{t('dan')} (No.{item.GYM_ADM_DNA_NO})</strong>
                                                            </div>
                                                        </div>
                                                        <div className="ta_list_box_body_list_li">
                                                            <div className="ta_list_box_body_list_text">
                                                                <span>{t('phoneNo2')}</span>
                                                                <strong>{item.GYM_ADM_MBL}</strong>
                                                            </div>
                                                        </div>
                                                        <div className="ta_list_box_body_list_li">
                                                            <div className="ta_list_box_body_list_text">
                                                                <span>{t('birthDayLabel2')}</span>
                                                                <strong>{item.GYM_ADM_BRTH_YMD}</strong>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="ta_list_box_footer">
                                                    <div className="ta_list_box_footer_inner">
                                                        <p>
                                                            {item.GYM_ADM_MEMO ? item.GYM_ADM_MEMO : "-"}
                                                        </p>
                                                    </div>
                                                </div>
                                                {test === 0 && (
                                                    <div className="overlay_box">
                                                        <div className="overlay_box_text">
                                                            <p>{t('tempSaving')}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </li>
                                    </>
                                }


                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="is_search_sec pt-0">
                    <div className="is_search_sec_inner">
                        <div className="is_ss_icon_content">
                            <div className="is_ss_icon">
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`}
                                />
                            </div>
                            <h4 className='mb-0'>{t('noAdminCoach')}</h4>
                            <button className='all_btn blue_btn width_171 m-auto' onClick={handleCreate}>{t('addAdminCoach')}</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default List;