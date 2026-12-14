import React, { useEffect, useRef, useState } from "react";
import { PostV1MySelectForm, PostV1MyUpdateApiForm } from "../../../../interface/master_management";
import { useModal } from "../../../../common/hooks/useModal";
import PasswordChangeModal from "../mod/PasswordChangeModal";
import PhoneNumberChangeModal from "../mod/PhoneNumberChangeModal";
import { usePostV1MyUpdate } from "../../../../hooks/master_management/usePostV1MyUpdate";
import { jwtInfo } from "../../../../common/state";
import { useAtomValue } from "jotai";
import ServiceTerminationModal from "../../../service/apply/mod/ServiceTerminationModal";
import MasterTerminationModal from "../../../service/apply/mod/MasterTerminationModal";
import { useTranslation } from 'react-i18next';

const Card = ({ postV1MySelect }: { postV1MySelect: PostV1MySelectForm }) => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const email = localStorage.getItem('t-nectEmail');
    const { handleModal } = useModal();
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const { mutate: postV1MyUpdate } = usePostV1MyUpdate(t('memberInfoUpdateSuccess'));

    // ✅ 이미지 업로드 상태
    const [profileImage, setProfileImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // 입력값 상태
    const [lastName, setLastName] = useState(postV1MySelect?.info?.G_MASTER_LAST_NM ?? '');
    const [firstName, setFirstName] = useState(postV1MySelect?.info?.G_MASTER_FRST_NM ?? '');
    const [gender, setGender] = useState(postV1MySelect?.info?.G_MASTER_GENDER ?? '');
    const [birth, setBirth] = useState(postV1MySelect?.info?.G_MASTER_BRTH_YMD ?? '');

    const handleShowPassword = () => setShowPassword(!showPassword);

    useEffect(() => {
        setLastName(postV1MySelect?.info?.G_MASTER_LAST_NM ?? '');
        setFirstName(postV1MySelect?.info?.G_MASTER_FRST_NM ?? '');
        setGender(postV1MySelect?.info?.G_MASTER_GENDER ?? '');
        setBirth(postV1MySelect?.info?.G_MASTER_BRTH_YMD ?? '');
    }, [postV1MySelect]);

    // ✅ 이미지 선택
    const handleUploadImage = () => {
        fileInputRef.current?.click();
    };

    // ✅ 파일 선택 시
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setProfileImage(file);
            setPreviewUrl(URL.createObjectURL(file)); // 미리보기 URL 생성
        }
    };

    // 비밀번호 변경
    const handleChangePassword = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'change_passward_popup',
            contents: <PasswordChangeModal data={postV1MySelect} />,
            type: ''
        })
    }

    // 전화번호 변경
    const handleChangePhoneNumber = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'change_passward_popup',
            contents: <PhoneNumberChangeModal data={postV1MySelect} />,
            type: ''
        })
    }

    const handleModifyInfo = (updatedFields?: Partial<PostV1MyUpdateApiForm>) => {
        postV1MyUpdate({
            g_master_id: jwt?.sub ?? '',
            g_master_frst_nm: updatedFields?.g_master_frst_nm ?? firstName,
            g_master_last_nm: updatedFields?.g_master_last_nm ?? lastName,
            g_master_gender: updatedFields?.g_master_gender ?? gender,
            g_master_brth_ymd: updatedFields?.g_master_brth_ymd ?? birth,
            g_master_eml: email ?? null,
            agree_marketing_yn: postV1MySelect?.info?.AGREE_MARKETING_YN ?? 'N'
        });
    };

    const handleNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleModifyInfo(); // 현재 상태값을 그대로 보냄
        }
    };

    const handleTerminationModal = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast',
            contents: <ServiceTerminationModal />,
            type: ''
        })
    }

    const handleMasterTerminationModal = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast',
            contents: <MasterTerminationModal />,
            type: ''
        })
    }

    return <>
        <div className="body-box">
            <div className='user_information_main'>
                <div className="user_info_content_parent">
                    <div className='user_info_content'>
                        <div className="user_info_content_left">
                            <div className="user_info_cl_content">
                                <div className="user_info_cl_content_text my_user_text">
                                    <h2>{lastName + firstName}</h2>
                                    <p>{localStorage.getItem('t-nectEmail')}</p>
                                </div>
                            </div>
                        </div>
                        <div className="user_info_content_right">
                            <div className="user_info_form">
                                <div className="row">
                                    <div className="col-12 col-md-12">
                                        <div className="form_row">
                                            <label className="form-label form_lable">{t('myEmailNotEditable')}</label>
                                            <input type="text" className="form-control inputField bg_gray2"
                                                placeholder={`${localStorage.getItem('t-nectEmail')}`} />
                                        </div>
                                    </div>
                                </div>
                                <div className="row pt24">
                                    <div className="col-12 col-md-12">
                                        <div className="form_row_with_btn">
                                            <div className="form_row">
                                                <label className="form-label form_lable">{t('passwordLabel')}</label>
                                                <div className="password_input_wrapper">
                                                    <input
                                                        type={showPassword ? 'text' : 'password'}
                                                        className="form-control inputField inputField_passward"
                                                        placeholder="12345678"
                                                        value={'12345678'}
                                                        readOnly
                                                    />
                                                    {/* <img
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/${showPassword ? 'eye_open_icon.png' : 'eye_closed_icon.png'}`}
                                                        alt="Toggle visibility"
                                                        className="eye_icon"
                                                        onClick={handleShowPassword}
                                                    /> */}
                                                </div>
                                            </div>
                                            <button className="all_btn light_blue_btn width_95 " onClick={handleChangePassword}>{t('updateLabel')}</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="row pt24">
                                    <div className="col-12 col-md-12">
                                        <div className="form_row_with_btn">
                                            <div className="form_row">
                                                <label className="form-label form_lable">{t('phoneNo')}</label>
                                                <input
                                                    type="text"
                                                    className="form-control inputField"
                                                    placeholder="0103254165"
                                                    value={postV1MySelect?.info?.G_MASTER_TELNO}
                                                    readOnly
                                                />
                                            </div>
                                            <button className="all_btn light_blue_btn width_95 " onClick={handleChangePhoneNumber}>{t('updateLabel')}</button>
                                        </div>
                                    </div>
                                </div>
                                <div className='row pt24'>
                                    <div className='col-12 col-md-12'>
                                        <div className="row align-items-end">
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <div className='lable_dot d-flex align-items-center pb10'>
                                                        <label className="form-label form_lable pb-0">{t('lastNameLabel')}</label>
                                                        <div className="lable_require_dot" />
                                                    </div>
                                                    {/* 성 */}
                                                    <input
                                                        type="text"
                                                        placeholder= {t('lastNamePlaceholder')}
                                                        className="form-control inputField"
                                                        value={lastName}
                                                        onChange={(e) => setLastName(e.target.value)}
                                                        onKeyDown={handleNameKeyDown}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <div className='lable_dot d-flex align-items-center pb10'>
                                                        <label className="form-label form_lable pb-0">{t('firstNameLabel')}</label>
                                                        <div className="lable_require_dot" />
                                                    </div>
                                                    {/* 이름 */}
                                                    <input
                                                        type="text"
                                                        placeholder= {t('firstNamePlaceholder')}
                                                        className="form-control inputField"
                                                        value={firstName}
                                                        onChange={(e) => setFirstName(e.target.value)}
                                                        onKeyDown={handleNameKeyDown}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className='row pt24'>
                                    <div className='col-12 col-md-12'>
                                        <div className="row align-items-end">
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <div className='lable_dot d-flex align-items-center pb10'>
                                                        <label className="form-label form_lable pb-0">{t('genderLabel')}</label>
                                                        <div className="lable_require_dot" />
                                                    </div>
                                                    {/* 성별 */}
                                                    <select
                                                        className="form-select formSelectField"
                                                        value={gender}
                                                        onChange={(e) => {
                                                            setGender(e.target.value);
                                                            handleModifyInfo({ g_master_gender: e.target.value });
                                                        }}
                                                    >
                                                        <option value="M">{t('male')}</option>
                                                        <option value="W">{t('female')}</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <div className='lable_dot d-flex align-items-center pb10'>
                                                        <label className="form-label form_lable pb-0">{t('birthDayLabel')}</label>
                                                        <div className="lable_require_dot" />
                                                    </div>
                                                    <div className="inputWithIcon">
                                                        {/* 생년월일 */}
                                                        <input
                                                            type="date"
                                                            placeholder="1900.01.01"
                                                            className="form-control inputField"
                                                            value={birth}
                                                            onChange={(e) => {
                                                                setBirth(e.target.value);
                                                                handleModifyInfo({ g_master_brth_ymd: e.target.value });
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row pt79">
                                    <div className="col-12 col-md-12">
                                        <div className="row align-items-end">
                                            <div className="col-12 col-md-6">
                                                <div className="myinfo_add">
                                                    <a className="color_red pointer" onClick={handleTerminationModal}>
                                                        {t('serviceCancel')}
                                                    </a>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="myinfo_add">
                                                    <a className="color_red pointer" onClick={handleMasterTerminationModal}>
                                                        {t('deleteAccount')}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* <div className='row pt24'>
                                    <div className='col-12 col-md-12'>
                                        <div className="row align-items-end">
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <label className="form-label form_lable">품계</label>
                                                    <select className="form-select formSelectField" disabled>
                                                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num: number) => {
                                                            return <option value={num}>{num}단</option>
                                                        })}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <label className="form-label form_lable">내 단 번호</label>
                                                    <div className="input_text_no">
                                                        <input
                                                            type="text"
                                                            placeholder="1970.01.23"
                                                            className="form-control inputField"
                                                            disabled
                                                        />
                                                    </div>
                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div></>
}

export default Card;