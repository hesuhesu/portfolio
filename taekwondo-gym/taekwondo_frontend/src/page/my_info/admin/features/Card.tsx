import React, { useEffect, useRef, useState } from "react";
import { useModal } from "../../../../common/hooks/useModal";
import PasswordChangeModal from "../mod/PasswordChangeModal";
import { gymInfo, jwtInfo } from "../../../../common/state";
import { useAtomValue } from "jotai";
import { PostV1MyAdmSelectForm, PostV1MyAdmUpdateApiForm } from "../../../../interface/account";
import { usePostV1MyAdmUpdate } from "../../../../hooks/account/usePostV1MyAdmUpdate";
import { useGetV1GymAdmPhotoViewOne } from "../../../../hooks/account/useGetV1GymAdmPhotoViewOne";
import { use } from "i18next";
import { set } from "react-hook-form";
import { useTranslation } from 'react-i18next';

const Card = ({ postV1MyAdmSelect }: { postV1MyAdmSelect: PostV1MyAdmSelectForm }) => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const email = localStorage.getItem('t-nectEmail');
    const { handleModal } = useModal();
    const { mutate: postV1MyAdmUpdate } = usePostV1MyAdmUpdate(t('memberInfoUpdateSuccess'));

    // ✅ 이미지 업로드 상태
    const [profileImage, setProfileImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data: getV1GymAdmPhotoViewOne } = useGetV1GymAdmPhotoViewOne({
        gym_adm_id: localStorage.getItem('t-nectAdm') || '',
        gym_id: gym?.gymId || '',
        gym_adm_img: postV1MyAdmSelect?.info?.[0]?.GYM_ADM_IMG || '',
    });
    // 입력값 상태
    const [lastName, setLastName] = useState(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM ?? '');
    const [firstName, setFirstName] = useState(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM ?? '');
    // const [gender, setGender] = useState(postV1MyAdmSelect?.info?.gym_adm_gender ?? '');
    const [birth, setBirth] = useState(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_BRTH_YMD ?? '');

    const [phoneNumber, setPhoneNumber] = useState(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_MBL ?? '');

    const [dan, setDan] = useState(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_DAN ?? '');
    const [danNum, setDanNum] = useState<string>(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_DNA_NO ?? '');

    useEffect(() => {
        setLastName(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_LAST_NM ?? '');
        setFirstName(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_FRST_NM ?? '');
        // setGender(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_GENDER ?? '');
        setBirth(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_BRTH_YMD ?? '');
        setDan(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_DAN ?? '');
        setDanNum(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_DNA_NO ?? '');
        setPhoneNumber(postV1MyAdmSelect?.info?.[0]?.GYM_ADM_MBL ?? '');
    }, [postV1MyAdmSelect]);

    useEffect(() => {
        if (!getV1GymAdmPhotoViewOne) return;

        let file: File | null = null;

        // Blob → File 변환
        if (getV1GymAdmPhotoViewOne instanceof Blob && !(getV1GymAdmPhotoViewOne instanceof File)) {
            file = new File(
                [getV1GymAdmPhotoViewOne],
                "profile_image.jpg",
                { type: getV1GymAdmPhotoViewOne.type, lastModified: Date.now() }
            );
        } else if (getV1GymAdmPhotoViewOne instanceof File) {
            file = getV1GymAdmPhotoViewOne;
        }

        if (file) {
            setProfileImage(file);
            setPreviewUrl(URL.createObjectURL(file)); // ✅ 초기에도 미리보기 URL 생성
        }
    }, [getV1GymAdmPhotoViewOne]);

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

            // 업로드 API 호출
            postV1MyAdmUpdate({
                gym_id: postV1MyAdmSelect?.info?.[0]?.GYM_ID ?? '',
                g_master_id: jwt?.sub ?? '',
                gym_adm_id: postV1MyAdmSelect?.info?.[0]?.GYM_ADM_ID ?? '',
                gym_adm_pswd: 'Hesu@1030', // 수정 필요
                gym_adm_mbl: phoneNumber,
                gym_adm_frst_nm: firstName,
                gym_adm_last_nm: lastName,
                gym_adm_brth_ymd: birth,
                gym_adm_img_file: file, // 파일 포함
            });
        }
    };

    // 비밀번호 변경
    const handleChangePassword = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'change_passward_popup',
            contents: <PasswordChangeModal data={postV1MyAdmSelect} />,
            type: ''
        })
    }

    const handleModifyInfo = (updatedFields?: Partial<PostV1MyAdmUpdateApiForm>) => {
        postV1MyAdmUpdate({
            gym_id: postV1MyAdmSelect?.info?.[0]?.GYM_ID ?? '',
            g_master_id: jwt?.sub ?? '',
            gym_adm_id: postV1MyAdmSelect?.info?.[0]?.GYM_ADM_ID ?? '',
            gym_adm_pswd: 'Hesu@1030', // 수정해야 함
            gym_adm_mbl: updatedFields?.gym_adm_mbl ?? phoneNumber,
            gym_adm_frst_nm: updatedFields?.gym_adm_frst_nm ?? firstName,
            gym_adm_last_nm: updatedFields?.gym_adm_last_nm ?? lastName,
            // gym_adm_gender: updatedFields?.gym_adm_gender ?? gender,
            gym_adm_brth_ymd: updatedFields?.gym_adm_brth_ymd ?? birth,
            // gym_adm_eml: email ?? null,
        });
    };

    const handleNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleModifyInfo(); // 현재 상태값을 그대로 보냄
    };

    return <>
        <div className="body-box">
            <div className='user_information_main'>
                <div className="user_info_content_parent">
                    <div className='user_info_content'>
                        <div className="user_info_content_left">
                            <div className="user_info_cl_content">
                                <div className="user_info_img">
                                    <img
                                        src={previewUrl ?? `${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                        alt="Profile"
                                    />
                                    <div className="edit_icon" onClick={handleUploadImage} style={{ cursor: "pointer" }}>
                                        <img
                                            alt="프로필 수정"
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/edit_icon.svg`}
                                        />
                                    </div>

                                    {/* 숨겨진 파일 업로드 input */}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        ref={fileInputRef}
                                        style={{ display: "none" }}
                                        onChange={handleImageChange}
                                    />
                                </div>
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
                                                        type='password'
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
                                                    placeholder="01012345678"
                                                    value={phoneNumber}
                                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                                    onKeyDown={handleNameKeyDown}
                                                />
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
                                                        placeholder={t('firstNamePlaceholder')}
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
                                                        <label className="form-label form_lable pb-0">{t('dan')}</label>
                                                        <div className="lable_require_dot" />
                                                    </div>
                                                    {/* 단 */}
                                                    <select
                                                        className="form-select formSelectField"
                                                        value={dan}
                                                        onChange={(e) => {
                                                            setDan(e.target.value);
                                                            handleModifyInfo({ gym_adm_dan: e.target.value });
                                                        }}>
                                                        {[4, 5, 6, 7, 8, 9].map((value) =>
                                                            <option key={value} value={value}>
                                                                {value}{t('dan')}
                                                            </option>
                                                        )}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form_row">
                                                    <div className='lable_dot d-flex align-items-center pb10'>
                                                        <label className="form-label form_lable pb-0">{t('danNo')}</label>
                                                        <div className="lable_require_dot" />
                                                    </div>
                                                    {/* 단 번호 */}
                                                    <input
                                                        type="text"
                                                        placeholder="123123"
                                                        className="form-control inputField"
                                                        value={danNum}
                                                        onChange={(e) => setDanNum(e.target.value)}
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
                                                                handleModifyInfo({ gym_adm_brth_ymd: e.target.value });
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">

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