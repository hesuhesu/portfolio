import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePostV1MyUpdateTelNo } from '../../../../hooks/master_management/usePostV1MyUpdateTelNo';
import { useAtomValue } from 'jotai';
import { gymInfo, jwtInfo } from '../../../../common/state';
import { useModal } from '../../../../common/hooks/useModal';
import { useState } from 'react';
import { PostV1MySelectForm } from '../../../../interface/master_management';
import { usePostV1CommonSendEmail } from '../../../../hooks/common/usePostV1CommonSendEmail';
import { usePostV1CommonSendEmailVerif } from '../../../../hooks/common/usePostV1CommonSendEmailVerif';
import { usePostV1CommonSendSms } from '../../../../hooks/common/usePostV1CommonSendSms';
import { usePostV1CommonSendSmsVerif } from '../../../../hooks/common/usePostV1CommonSendSmsVerif';
import { useTranslation } from 'react-i18next';

interface Info {
    g_master_id: string;
    g_master_eml: string;
    eml_cert_cd: string;
    old_telno: string;
    new_telno: string;
}

const PhoneNumberChangeModal = ({ data }: { data: PostV1MySelectForm }) => {

    const { t } = useTranslation();

    const { resetModal } = useModal();
    const [info, setInfo] = useState<Info>({
        g_master_id: data?.info?.G_MASTER_ID,
        g_master_eml: '',
        eml_cert_cd: '',
        old_telno: data?.info?.G_MASTER_TELNO,
        new_telno: ''
    });
    const [sms_cert_cd, set_sms_cert_cd] = useState<string>('');
    const [authEmailMode, setAuthEmailMode] = useState<number>(0); // 0: 아직, 1: 보냄, 2: 인증 완료
    const [authPhoneNumberMode, setAuthPhoneNumberMode] = useState<number>(0); // 0: 아직, 1: 보냄, 2: 인증 완료
    const { mutate: postV1CommonSendEmail } = usePostV1CommonSendEmail(); // 이메일 인증 번호
    const { mutate: postV1CommonSendEmailVerif } = usePostV1CommonSendEmailVerif(); // 이메일 인증
    const { mutate: postV1CommonSendSms } = usePostV1CommonSendSms(); // sms 발송
    const { mutate: postV1CommonSendSmsVerif } = usePostV1CommonSendSmsVerif(); // sms 발송 번호 검증
    const { mutate: postV1MyUpdateTelno } = usePostV1MyUpdateTelNo(t('phoneNumberUpdateSuccess')); // 관장 핸드폰 번호 수정

    const handleClose = () => resetModal(1);

    // 이메일 인증 코드 전송
    const handleSendEmailCode = () => {
        postV1CommonSendEmail({ eml_to: info?.g_master_eml, eml_se: 'B' }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) setAuthEmailMode(1);
            }
        })
    }
    // 이메일 인증
    const handleEmailAuth = () => {
        postV1CommonSendEmailVerif({ eml_to: info?.g_master_eml, eml_cert_cd: info?.eml_cert_cd, eml_se: 'B' }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) setAuthEmailMode(2);
            }
        })
    }

    // 휴대폰 인증 코드 전송
    const handleSendPhoneNumberCode = () => {
        postV1CommonSendSms({ sms_to: info?.new_telno, sms_se: 'D' }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) setAuthPhoneNumberMode(1);
            }
        })
    }
    // 휴대폰 인증
    const handlePhoneNumberAuth = () => {
        postV1CommonSendSmsVerif({ sms_to: info?.new_telno, sms_cert_cd: sms_cert_cd, sms_se: 'D' }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) setAuthPhoneNumberMode(2);
            }
        })
    }

    // 휴대폰 번호 변경
    const handleSubmit = () => {
        postV1MyUpdateTelno(info, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) resetModal(1);
            }
        });
    };

    const isFormValid = sms_cert_cd && info.g_master_eml && info.eml_cert_cd && info.new_telno;

    return (
        <Modal.Body className='custom_popup'>
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>
            <div className='custom_popup_body'>
                <h2 className='mb-0'>{t('phoneNumberUpdate')}</h2>
                <div className='popup_form'>
                    <div className="row">
                        <div className="col-12 col-md-12">
                            <div className="form_row_with_btn">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('emailVerification')}</label>
                                    {/* 휴대폰 번호 입력 */}
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder= {t('enterCurrentEmail')}
                                        value={info.g_master_eml}
                                        onChange={(e) => setInfo((prev) => ({ ...prev, g_master_eml: e.target.value }))}
                                        inputMode="numeric" // 모바일 키패드 숫자
                                        pattern="[0-9]*"     // iOS 지원용
                                        disabled={authEmailMode === 2}
                                    />
                                </div>
                                {authEmailMode !== 2 ?
                                    <button
                                        className={`all_btn ${authEmailMode === 1 ? 'blue_btn' : 'light_gray_btn'} width_127`}
                                        onClick={handleSendEmailCode}
                                    >
                                        {authEmailMode === 1 ? t('resend') : t('sendCode')}
                                    </button> :
                                    <button
                                        className={`all_btn light_gray_btn width_127`}
                                        disabled
                                    >
                                        {t('verifyAcc')}
                                    </button>
                                }
                            </div>
                        </div>
                        {authEmailMode > 0 &&
                            <div className="col-12 col-md-12 pt10">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        {/* <div className='lable_dot d-flex align-items-center pb10'>
                                            <label className="form-label form_lable pb-0">휴대폰 번호</label>
                                            <div className="lable_require_dot" />
                                        </div> */}
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder= {t('enterVerificationCode')}
                                            value={info.eml_cert_cd}
                                            onChange={(e) => {
                                                const onlyNums = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 허용
                                                if (onlyNums?.length > 6) return;
                                                setInfo((prev) => ({ ...prev, eml_cert_cd: onlyNums }));
                                            }}
                                            inputMode="numeric" // 모바일 키패드 숫자
                                            pattern="[0-9]*"     // iOS 지원용
                                            disabled={authEmailMode === 2}
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127 pointer" onClick={handleEmailAuth} disabled={authEmailMode === 2}>{authEmailMode === 2 ? t('verifyAcc') : t('verify')}</button>
                                </div>
                            </div>
                        }
                    </div>
                    <div className="row pt24">
                        <div className="col-12 col-md-12">
                            <div className="form_row_with_btn">
                                <div className="form_row">
                                    <label className="form-label form_lable">{t('verifyNewPhoneNumber')}</label>
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder={t('enterNewPhoneNumber')}
                                        value={info.new_telno}
                                        onChange={(e) => {
                                            const onlyNums = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 허용
                                            if (onlyNums?.length > 11) return;
                                            setInfo((prev) => ({ ...prev, new_telno: onlyNums }));
                                        }}
                                        inputMode="numeric" // 모바일 키패드 숫자
                                        pattern="[0-9]*"     // iOS 지원용
                                        disabled={authPhoneNumberMode === 2}
                                    />
                                </div>
                                {authPhoneNumberMode !== 2 ?
                                    <button
                                        className={`all_btn ${info.new_telno.length === 11 ? 'blue_btn' : 'light_gray_btn'} width_127`}
                                        onClick={handleSendPhoneNumberCode}
                                        disabled={info.new_telno.length !== 11}
                                    >
                                        {authPhoneNumberMode === 1 ? t('resend') : t('sendCode')}
                                    </button> :
                                    <button
                                        className={`all_btn light_gray_btn width_127`}
                                        disabled={info.new_telno.length !== 11}
                                    >
                                        {t('verifyAcc')}
                                    </button>
                                }
                            </div>
                        </div>
                        {authPhoneNumberMode > 0 &&
                            <div className="col-12 col-md-12 pt10">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        {/* <div className='lable_dot d-flex align-items-center pb10'>
                                            <label className="form-label form_lable pb-0">휴대폰 번호</label>
                                            <div className="lable_require_dot" />
                                        </div> */}
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder={t('enterVerificationNumber')}
                                            value={sms_cert_cd}
                                            onChange={(e) => {
                                                const onlyNums = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 허용
                                                if (onlyNums?.length > 6) return;
                                                set_sms_cert_cd(onlyNums);
                                            }}
                                            inputMode="numeric" // 모바일 키패드 숫자
                                            pattern="[0-9]*"     // iOS 지원용
                                            disabled={authPhoneNumberMode === 2}
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127 pointer" onClick={handlePhoneNumberAuth} disabled={authPhoneNumberMode === 2}>{authPhoneNumberMode === 2 ? t('verifyAcc') : t('verify')}</button>
                                </div>
                            </div>
                        }
                    </div>
                    <div className="row pt24">
                        <div className="col-12 col-md-12">
                            <div className="form_row">
                                <label className="form-label form_lable">{t('passwordLabel')}</label>
                                <input type="text" className="form-control inputField"
                                    placeholder={t('pwRequired')} />
                            </div>
                        </div>
                    </div>
                    <div className="row pt30">
                        <div className="col-12 col-md-12 d-flex align-items-center justify-content-center">
                            <button
                                onClick={handleSubmit}
                                className={`all_btn ${sms_cert_cd && info.g_master_eml && info.eml_cert_cd && info.new_telno
                                    ? 'blue_btn'
                                    : 'light_gray_btn'
                                    } width_137 pointer`}
                                disabled={!isFormValid}
                            >
                                {t('resetPw')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Modal.Body>
    );
}

export default PhoneNumberChangeModal;
