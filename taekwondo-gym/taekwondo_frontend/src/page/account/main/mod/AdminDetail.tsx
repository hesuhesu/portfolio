import { Modal } from "react-bootstrap";
import { PostV1GymAdmSelectFormItem } from "../../../../interface/account";
import { useModal } from "../../../../common/hooks/useModal";
import { set, useForm } from "react-hook-form";
import { defaultPostV1GymAdmUpdateApiForm, PostV1GymAdmUpdateApiForm } from "../../../../interface/account";
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from "react";
import { gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { usePostV1GymAdmUpdate } from "../../../../hooks/account/usePostV1GymAdmUpdate";

type MenuItem = {
    id: number;
    label: string;
    value?: number; // 소분류만 value 가 존재
    children?: MenuItem[]; // 중분류일 경우만 존재
};

// show={reloadPageShowModal}
//             onHide={handleCloseReloadPageModal}
//             dialogClassName="customModalWidth"
//             size="xl"
//             aria-labelledby="contained-modal-title-vcenter"
//             centered
//             className="custom_poup_main register_administrator_popup_main"

// modalSize: 'xl'
// custom_poup_main register_administrator_popup_main
const AdminDetail = ({ data, imgUrl }: { data: PostV1GymAdmSelectFormItem; imgUrl: string | undefined }) => {

    const { t, i18n } = useTranslation();
    const { resetModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const { register, handleSubmit, formState: { errors } } = useForm<PostV1GymAdmUpdateApiForm>({
        defaultValues: {
            ...defaultPostV1GymAdmUpdateApiForm,
            gym_id: data.GYM_ID ?? '',
            g_master_id: data.G_MASTER_ID ?? '',
            gym_adm_id: data.GYM_ADM_ID,
            gym_adm_frst_nm: data.GYM_ADM_FRST_NM,
            gym_adm_last_nm: data.GYM_ADM_LAST_NM,
            gym_adm_brth_ymd: data.GYM_ADM_BRTH_YMD ?? '',
            gym_adm_dan: data.GYM_ADM_DAN ?? '4',
            gym_adm_dna_no: data.GYM_ADM_DNA_NO ?? '',
            gym_adm_mbl: data.GYM_ADM_MBL,
            gym_adm_memo: data.GYM_ADM_MEMO ?? '',
            gym_adm_menu: data.GYM_ADM_MENU,
        }
    });
    const { mutate: postV1GymAdmUpdate } = usePostV1GymAdmUpdate();
    const [checkedValues, setCheckedValues] = useState<number[]>([]); // 선택된 메뉴
    const [selectedImg, setSelectedImg] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(imgUrl || null);

    const menuItems: MenuItem[] = [
        {
            id: 1,
            label: t('dashboardLabel2'),
            value: 1,
        },
        {
            id: 2,
            label: t('AuditLabel'),
            children: [
                { id: 3, label: t('managePromotionSystem'), value: 2 },
                { id: 4, label: t('auditStandardLabel'), value: 3 },
                { id: 5, label: t('advancementscheduleLabel'), value: 4 },
                { id: 6, label: t('managePromotionTargets'), value: 5 },
            ],
        },
        {
            id: 7,
            label: t('promotionExam'),
            children: [
                { id: 8, label: t('onlineAuditLabel'), value: 6 },
                { id: 9, label: t('auditResultManageLabel'), value: 7 },
            ],
        },
        {
            id: 10,
            label: t('studentLabel'),
            value: 8,
        },
        {
            id: 11,
            label: t('gymInfoManageLabel'),
            children: [
                { id: 12, label: t('gymInfoManageLabel'), value: 9 },
                { id: 13, label: t('trainingFeeManageLabel'), value: 10 },
                { id: 14, label: t('notificationLabel'), value: 11 },
                { id: 15, label: t('studentInquiryLabel'), value: 12 },
            ],
        },
        {
            id: 16,
            label: t('accountLabel'),
            value: 13
        },
        {
            id: 17,
            label: t('serviceManage'),
            children: [
                { id: 18, label: t('serviceApplyLabel'), value: 14 },
                { id: 19, label: t('serviceInquiryLabel'), value: 15 },
            ],
        }
    ];

    useEffect(() => {
        if (!data) return;
        setCheckedValues(data.GYM_ADM_MENU?.split(',').map(Number) || []);
        setSelectedImg(null);
    }, [data]);
    // 파일 선택 핸들러
    const handleImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImg(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    // 개별 선택
    const isChecked = (value: number | undefined) =>
        value !== undefined && checkedValues.includes(value);

    const handleSingleToggle = (value: number | undefined) => {
        if (value === undefined) return;

        setCheckedValues(prev =>
            prev.includes(value)
                ? prev.filter(v => v !== value)
                : [...prev, value]
        );
    };

    const handleGroupToggle = (group: MenuItem) => {
        if (!group.children) {
            if (group.value !== undefined) handleSingleToggle(group.value);
            return;
        }

        const childValues = group.children.map(child => child.value!).filter(Boolean);
        const isAllChecked = childValues.every(val => checkedValues.includes(val));

        setCheckedValues(prev =>
            isAllChecked
                ? prev.filter(v => !childValues.includes(v)) // 전체 해제
                : Array.from(new Set([...prev, ...childValues])) // 전체 체크
        );
    };

    const isGroupChecked = (group: MenuItem) => {
        if (!group.children) return isChecked(group.value);
        const childValues = group.children.map(child => child.value!).filter(Boolean);
        return childValues.every(val => checkedValues.includes(val));
    };

    // 전체 선택
    const handleAllToggle = () => {
        const allValues = menuItems.flatMap(item =>
            item.children
                ? item.children.map(c => c.value!).filter(Boolean)
                : item.value !== undefined ? [item.value] : []
        );
        const isAllChecked = allValues.every(val => checkedValues.includes(val));

        setCheckedValues(isAllChecked ? [] : allValues);
    };

    const isAllChecked = () => {
        const allValues = menuItems.flatMap(item =>
            item.children
                ? item.children.map(c => c.value!).filter(Boolean)
                : item.value !== undefined ? [item.value] : []
        );
        return allValues.every(val => checkedValues.includes(val));
    };

    const handleClose = () => resetModal(1);

    const onSubmit = (formData: PostV1GymAdmUpdateApiForm) => {
        const missingFields: string[] = [];

        if (formData.gym_adm_pswd !== formData.gym_adm_pswd_confirm) {
            showToast({
                string: t('passwordNotMatch'),
                type: 1,
            });
            return;
        }

        // 필수 항목 체크
        if (!formData.gym_adm_last_nm || !formData.gym_adm_frst_nm) missingFields.push(t('userName'));
        if (!formData.gym_adm_id) missingFields.push(t('loginId'));
        if (!formData.gym_adm_pswd) missingFields.push(t('setPassword'));
        if (!formData.gym_adm_pswd_confirm) missingFields.push(t('confirmPassword'));
        if (!formData.gym_adm_mbl) missingFields.push(t('phoneNo'));
        if (!formData.gym_adm_brth_ymd) missingFields.push(t('birthDayLabel'));
        if (!formData.gym_adm_dan) missingFields.push(t('selectDan'));
        if (!formData.gym_adm_dna_no) missingFields.push(t('danNumber'));
        if (!formData.gym_adm_memo) missingFields.push(t('memo'));
        if (missingFields.length > 0) {
            showToast({
                string: `[${missingFields.join(', ')}] ${t('enterItem')}`,
                type: 1,
            });
            return;
        }

        console.log('formData', { ...formData, gym_adm_menu: checkedValues.join(','), gym_adm_img_file: selectedImg });
        postV1GymAdmUpdate({ ...formData, gym_adm_menu: checkedValues.join(','), gym_adm_img_file: selectedImg }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    showToast({
                        string: `[${formData.gym_adm_last_nm + formData.gym_adm_frst_nm}] 사범 / 관리자가 등록 되었습니다.`,
                        type: 0,
                    });
                }
            }
        });
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Modal.Header closeButton className="border-0" />

            <Modal.Header className="justify-content-center border-0 py-0">
                <Modal.Title
                    id="contained-modal-title-vcenter"
                    className="popupHeader center"
                >
                    {t('addAdminCoach2')}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="popup_body">
                <div className="register_administrator_popup">
                    <div className="register_administrator_popup_left">
                        <div className="row">
                            <div className="col-12 col-md-7">
                                <h2 className="popup_field_heading">{t('attachImage')}</h2>
                                <div className="d-flex align-items-center">
                                    {/* unselect img */}
                                    {/* <div className="user_profile_img">
                          <div className="user_profile_img_icon">
                            <img
                              alt=""
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/img_icon.svg`}
                            />
                            <span>이미지 업로드</span>
                          </div>
                        </div> */}
                                    {/* unselect img */}
                                    <div className="user_profile_img_upload">
                                        <img
                                            alt=""
                                            src={previewUrl || `${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                        />
                                    </div>
                                    <input
                                        type="file"
                                        id="gym_adm_img_file"
                                        accept="image/png, image/jpeg"
                                        style={{ display: 'none' }}
                                        onChange={handleImgChange}
                                    />

                                    <div className="user_profile_img_info ps-4">
                                        <p className="mb-0">
                                            {t('pngJpgImage')} <br />
                                            {t('recommendedImageSize')} <br />{t('fileSizeLimit')}
                                        </p>
                                        <button type="button" className="all_btn width_109" onClick={() => document.getElementById('gym_adm_img_file')?.click()}>
                                            {t('attachImage')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-5">
                                <div className="form_row">
                                    <label className="form-label form_lable">
                                        {t('adminCoachName')}
                                    </label>
                                    <div style={{ display: 'flex', flexDirection: 'row' }}>
                                        <div className={`${errors.gym_adm_last_nm ? '' : ''}`}>
                                            <input
                                                type="text"
                                                placeholder={t('lastNamePlaceholder')}
                                                className="form-control inputField ps-2"
                                                {...register('gym_adm_last_nm', { required: true })}
                                            />
                                        </div>
                                        <div className={`${errors.gym_adm_frst_nm ? '' : ''}`}>
                                            <input
                                                type="text"
                                                placeholder={t('firstNamePlaceholder')}
                                                className="form-control inputField ps-2 ml-2"
                                                {...register('gym_adm_frst_nm', { required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="form_row pt-4">
                                    <label className="form-label form_lable">
                                        {t('setLoginId')}
                                    </label>
                                    <div className={`${errors.gym_adm_id ? '' : ''}`}>
                                        <input
                                            type="text"
                                            placeholder={t('createLoginId')}
                                            className="form-control inputField ps-2"
                                            value={data?.GYM_ADM_LOGIN_ID}
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-7">
                                <div className="form_row">
                                    <label className="form-label form_lable">
                                        {t('setPassword')}
                                    </label>
                                    <input
                                        type="password"
                                        placeholder={t('setLoginPw')}
                                        className="form-control inputField"
                                        {...register('gym_adm_pswd')}
                                    />
                                </div>
                            </div>

                            <div className="col-12 col-md-5">
                                <div className="form_row">
                                    <label className="form-label form_lable">
                                        {t('confirmPassword')}
                                    </label>
                                    <input
                                        type="password"
                                        placeholder={t('reenterLoginPw')}
                                        className="form-control inputField"
                                        {...register('gym_adm_pswd_confirm')}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-7">
                                <div className="form_row">
                                    <label className="form-label form_lable">
                                        {t('addPhoneNumber')}
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder={t('phonePattern2')}
                                        {...register('gym_adm_mbl')}
                                    />
                                </div>
                            </div>
                            <div className="col-12 col-md-5">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('birthDayLabel')}</label>
                                    <div className="inputWithIcon">
                                        <input
                                            type="date"
                                            placeholder={t('selectBirthDate')}
                                            className="form-control inputField"
                                            {...register('gym_adm_brth_ymd')}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-7">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('selectDan')}</label>
                                    <select className="form-select formSelectField" {...register('gym_adm_dan')}>
                                        <option value="4">4{t('dan')}</option>
                                        <option value="5">5{t('dan')}</option>
                                        <option value="6">6{t('dan')}</option>
                                        <option value="7">7{t('dan')}</option>
                                        <option value="8">8{t('dan')}</option>
                                        <option value="9">9{t('dan')}</option>
                                    </select>
                                </div>
                            </div>

                            <div className="col-12 col-md-5">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('danNumber')}</label>
                                    <div className="input_text_left pl-0">
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder={t('enterDanNumber')}
                                            {...register('gym_adm_dna_no')}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row pt24">
                            <div className="col-12 col-md-12">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('memo')}</label>
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder={t('memoPlaceholder')}
                                        {...register('gym_adm_memo')}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="row pt30">
                            <div className="col-12 col-md-12">
                                <div className="d-flex align-items-center justify-content-center m-0">
                                    <button className="all_btn light_blue_btn width_109 mr10" type="button" onClick={handleClose}>
                                        {t('cancelRegister')}
                                    </button>
                                    <button className="all_btn blue_btn width_92">
                                        {t('registerComplete')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/** 접근 메뉴 설정 */}
                    <div className="register_administrator_popup_right">
                        <div className="register_administrator_popup_right_inner">
                            <div className="register_administrator_popup_right_header">
                                <h4>{t('setMenuAccess')}</h4>
                                <div className="checkbox_with_text">
                                    <div className="sd_check_box_main">
                                        <label className="tick_custom_checkbox">
                                            <input
                                                type="checkbox"
                                                checked={isAllChecked()}
                                                onChange={handleAllToggle}
                                            />
                                            <span className="tick_checkmark"></span>
                                        </label>
                                    </div>
                                    <p className="checkbox_text pt-0">{t('selectAll2')}</p>
                                </div>
                            </div>

                            <div className="ra_popup_right_body">
                                <div className="ra_popup_right_body_inner">
                                    <div className="ra_popup_right_list">
                                        {/* {menuItems.map((item) => {
                                            const isGroup = !!item.children;

                                            if (!isGroup) {
                                                return (
                                                    <label key={item.id}>
                                                        <input
                                                            type="checkbox"
                                                            checked={isChecked(item.value)}
                                                            onChange={() => handleSingleToggle(item.value)}
                                                        />
                                                        {item.label}
                                                    </label>
                                                );
                                            }

                                            const groupValues = item.children.map((c) => c.value!).filter(Boolean);
                                            const isGroupChecked = groupValues.every((val) => checkedValues.includes(val));

                                            return (

                                            )
                                        }) */}
                                        {menuItems.map((item) => (
                                            <div key={item.id} className="ra_popup_right_list_li">
                                                <div className="ra_popup_right_list_header">
                                                    <div className="checkbox_with_text">
                                                        <div className="sd_check_box_main">
                                                            <label className="tick_custom_checkbox">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={isGroupChecked(item)}
                                                                    onChange={() => handleGroupToggle(item)}
                                                                />
                                                                <span className="tick_checkmark"></span>
                                                            </label>
                                                        </div>
                                                        <p className="checkbox_text pt-0">{item.label}</p>
                                                    </div>
                                                </div>

                                                {item.children && (
                                                    <div className="ra_checkbox_list">
                                                        <ul>
                                                            {item.children.map((child) => (
                                                                <li key={child.id}>
                                                                    <div className="checkbox_with_text">
                                                                        <div className="sd_check_box_main">
                                                                            <label className="tick_custom_checkbox">
                                                                                <input
                                                                                    type="checkbox"
                                                                                    checked={isChecked(child.value)}
                                                                                    onChange={() => handleSingleToggle(child.value)}
                                                                                />
                                                                                <span className="tick_checkmark"></span>
                                                                            </label>
                                                                        </div>
                                                                        {i18n.language === 'ko'
                                                                            ?
                                                                            <p className="checkbox_text pt-0">{child.label}</p>
                                                                            :
                                                                            <p className="checkbox_text pt-0" style={{ wordBreak: 'break-word', whiteSpace: 'normal', lineHeight: '1.4' }}>{child.label}</p>
                                                                        }
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        ))}


                                        {/* <div className="ra_popup_right_list_li">
                                            <div className="ra_popup_right_list_header">
                                                <div className="checkbox_with_text">
                                                    <div className="sd_check_box_main">
                                                        <label className="tick_custom_checkbox">
                                                            <input type="checkbox" />
                                                            <span className="tick_checkmark"></span>
                                                        </label>
                                                    </div>
                                                    <p className="checkbox_text pt-0">{t('dashboardLabel2')}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="ra_popup_right_list_li">
                                            <div className="ra_popup_right_list_header">
                                                <div className="checkbox_with_text">
                                                    <div className="sd_check_box_main">
                                                        <label className="tick_custom_checkbox">
                                                            <input type="checkbox" />
                                                            <span className="tick_checkmark"></span>
                                                        </label>
                                                    </div>
                                                    <p className="checkbox_text pt-0">{t('AuditLabel')}</p>
                                                </div>
                                            </div>
                                            <div className="ra_checkbox_list">
                                                <ul>
                                                    <li>
                                                        <div className="checkbox_with_text">
                                                            <div className="sd_check_box_main">
                                                                <label className="tick_custom_checkbox">
                                                                    <input type="checkbox" />
                                                                    <span className="tick_checkmark"></span>
                                                                </label>
                                                            </div>
                                                            <p className="checkbox_text pt-0">{t('managePromotionSystem')}</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="checkbox_with_text">
                                                            <div className="sd_check_box_main">
                                                                <label className="tick_custom_checkbox">
                                                                    <input type="checkbox" />
                                                                    <span className="tick_checkmark"></span>
                                                                </label>
                                                            </div>
                                                            <p className="checkbox_text pt-0">{t('auditStandardLabel')}</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="checkbox_with_text">
                                                            <div className="sd_check_box_main">
                                                                <label className="tick_custom_checkbox">
                                                                    <input type="checkbox" />
                                                                    <span className="tick_checkmark"></span>
                                                                </label>
                                                            </div>
                                                            <p className="checkbox_text pt-0">{t('advancementscheduleLabel')}</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="checkbox_with_text">
                                                            <div className="sd_check_box_main">
                                                                <label className="tick_custom_checkbox">
                                                                    <input type="checkbox" />
                                                                    <span className="tick_checkmark"></span>
                                                                </label>
                                                            </div>
                                                            <p className="checkbox_text pt-0">{t('managePromotionTargets')}</p>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="ra_popup_right_list_li">
                                            <div className="ra_popup_right_list_header">
                                                <div className="checkbox_with_text">
                                                    <div className="sd_check_box_main">
                                                        <label className="tick_custom_checkbox">
                                                            <input type="checkbox" />
                                                            <span className="tick_checkmark"></span>
                                                        </label>
                                                    </div>
                                                    <p className="checkbox_text pt-0">{t('promotionExam')}</p>
                                                </div>
                                            </div>
                                            <div className="ra_checkbox_list">
                                                <ul>
                                                    <li>
                                                        <div className="checkbox_with_text">
                                                            <div className="sd_check_box_main">
                                                                <label className="tick_custom_checkbox">
                                                                    <input type="checkbox" />
                                                                    <span className="tick_checkmark"></span>
                                                                </label>
                                                            </div>
                                                            <p className="checkbox_text pt-0">{t('onlineAuditLabel')}</p>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="checkbox_with_text">
                                                            <div className="sd_check_box_main">
                                                                <label className="tick_custom_checkbox">
                                                                    <input type="checkbox" />
                                                                    <span className="tick_checkmark"></span>
                                                                </label>
                                                            </div>
                                                            <p className="checkbox_text pt-0">{t('auditResultManageLabel')}</p>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="ra_popup_right_list_li">
                                            <div className="ra_popup_right_list_header">
                                                <div className="checkbox_with_text">
                                                    <div className="sd_check_box_main">
                                                        <label className="tick_custom_checkbox">
                                                            <input type="checkbox" />
                                                            <span className="tick_checkmark"></span>
                                                        </label>
                                                    </div>
                                                    <p className="checkbox_text pt-0">{t('studentLabel')}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="ra_popup_right_list_li">
                                            <div className="ra_popup_right_list_header">
                                                <div className="checkbox_with_text">
                                                    <div className="sd_check_box_main">
                                                        <label className="tick_custom_checkbox">
                                                            <input type="checkbox" />
                                                            <span className="tick_checkmark"></span>
                                                        </label>
                                                    </div>
                                                    <p className="checkbox_text pt-0">{t('serviceManage')}</p>
                                                </div>
                                            </div>
                                        </div> */}

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal.Body>

            <Modal.Footer className="popup_footer flex justify-content-center border-0 d-none">
                <div className="d-flex align-items-center justify-content-center m-0">
                    <button className="all_btn light_blue_btn width_109 mr10" type="button">
                        {t('deleteStudent2')}
                    </button>
                    <button className="all_btn blue_btn width_92" type="button">{t('editCompleted')}</button>
                </div>
            </Modal.Footer>
        </form>
    )
}


export default AdminDetail;