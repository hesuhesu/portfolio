import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostV1MyUpdatePwd } from '../../../../hooks/master_management/usePostV1MyUpdatePwd';
import { useState } from 'react';
import { PostV1MySelectForm, PostV1MyUpdatePwdApiForm } from '../../../../interface/master_management';
import { gymInfo, showToastAtom } from '../../../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { usePostV1CommonSendSms } from '../../../../hooks/common/usePostV1CommonSendSms';
import { usePostV1CommonSendSmsVerif } from '../../../../hooks/common/usePostV1CommonSendSmsVerif';
import { useHandleErrorCode } from '../../../../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';

const PasswordChangeModal = ({ data }: { data: PostV1MySelectForm }) => {

    const { t } = useTranslation();

    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const handleErrorCode = useHandleErrorCode();
    const [authMode, setAuthMode] = useState<number>(0); // 0: 아직, 1: 보냄, 2: 인증 완료
    const [info, setInfo] = useState<PostV1MyUpdatePwdApiForm>({
        g_master_id: data?.info?.G_MASTER_ID,
        g_master_eml: data?.info?.G_MASTER_EML,
        g_master_telno: '',
        sms_cert_cd: '',
        old_pswd: '',
        new_pswd: ''
    });
    const [passwordAgain, setPasswordAgain] = useState<string>('');
    const { mutate: postV1CommonSendSms } = usePostV1CommonSendSms(); // sms 발송
    const { mutate: postV1CommonSendSmsVerif } = usePostV1CommonSendSmsVerif(); // sms 발송 번호 검증
    const { mutate: postV1MyUpdatePwd } = usePostV1MyUpdatePwd(t('pwUpdateSuccess')); // 비밀번호 변경

    const handleClose = () => resetModal(1);

    // 인증 코드 전송
    const handleSendCode = () => {
        postV1CommonSendSms({ sms_to: info?.g_master_telno, sms_se: "D" }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    setAuthMode(1);
                    return;
                }
            },
            onError: () => {
                showToast({
                    string: t('unknownError'),
                    type: 1
                })
            }
        })
    }

    // 인증 하기
    const handleAuth = () => {
        postV1CommonSendSmsVerif({ sms_to: info?.g_master_telno, sms_se: "D", sms_cert_cd: info?.sms_cert_cd }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    setAuthMode(2);
                    return;
                }
                handleErrorCode({ code: res?.data?.code, string: String(res?.data?.message) });
            },
        })
    }

    // 비밀번호 변경
    const handleSubmit = () => {
        if (passwordAgain !== info?.new_pswd) {
            showToast({
                string: t('NotMatchPwd'),
                type: 1
            })
            return;
        }
        postV1MyUpdatePwd(info, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) resetModal(1);
            }
        });
    };

    const isFormValid =
        info.g_master_telno.trim() !== '' &&
        info.sms_cert_cd.trim() !== '' &&
        info.old_pswd.trim() !== '' &&
        info.new_pswd.trim() !== '' &&
        passwordAgain.trim() !== '';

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
                <h2 className='mb-0'>{t('updatePw')}</h2>

                <div className='popup_form'>
                    <div className="row">
                        <div className="col-12 col-md-12">
                            <div className="form_row_with_btn">
                                <div className="form_row">
                                    <div className='lable_dot d-flex align-items-center pb10'>
                                        <label className="form-label form_lable pb-0">{t('phoneLabel')}</label>
                                        <div className="lable_require_dot" />
                                    </div>
                                    {/* 휴대폰 번호 입력 */}
                                    <input
                                        type="text"
                                        className="form-control inputField"
                                        placeholder= {t('numberPattern')}
                                        value={info.g_master_telno}
                                        onChange={(e) => {
                                            const onlyNums = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 허용
                                            if (onlyNums?.length > 11) return;
                                            setInfo((prev) => ({ ...prev, g_master_telno: onlyNums }));
                                        }}
                                        inputMode="numeric" // 모바일 키패드 숫자
                                        pattern="[0-9]*"     // iOS 지원용
                                        disabled={authMode === 2}
                                    />
                                </div>
                                {authMode !== 2 ?
                                    <button
                                        className={`all_btn ${info.g_master_telno.length === 11 ? 'blue_btn' : 'light_gray_btn'} width_127`}
                                        onClick={handleSendCode}
                                        disabled={info.g_master_telno.length !== 11}
                                    >
                                        {authMode === 1 ? t('resend') : t('sendCode')}
                                    </button> :
                                    <button
                                        className={`all_btn light_gray_btn width_127`}
                                        disabled={info.g_master_telno.length !== 11}
                                    >
                                        {t('verifyAcc')}
                                    </button>
                                }
                            </div>
                        </div>
                        {authMode > 0 &&
                            <div className="col-12 col-md-12 pt10">
                                <div className="form_row_with_btn">
                                    <div className="form_row">
                                        {/* <div className='lable_dot d-flex align-items-center pb10'>
                                            <label className="form-label form_lable pb-0">휴대폰 번호</label>
                                            <div className="lable_require_dot" />
                                        </div> */}
                                        {/* 인증 코드 입력 */}
                                        <input
                                            type="text"
                                            className="form-control inputField"
                                            placeholder="123456"
                                            value={info.sms_cert_cd}
                                            onChange={(e) => {
                                                const onlyNums = e.target.value.replace(/[^0-9]/g, ''); // 숫자만 허용
                                                if (onlyNums?.length > 6) return;
                                                setInfo((prev) => ({ ...prev, sms_cert_cd: onlyNums }));
                                            }}
                                            inputMode="numeric" // 모바일 키패드 숫자
                                            pattern="[0-9]*"     // iOS 지원용
                                            disabled={authMode === 2}
                                        />
                                    </div>
                                    <button className="all_btn light_gray_btn width_127" onClick={handleAuth} disabled={authMode === 2}>{authMode === 2 ? t('verifyAcc') : t('verify')}</button>
                                </div>
                            </div>
                        }
                    </div>
                    <div className="row pt24">
                        <div className="col-12 col-md-12">
                            <div className="form_row">
                                <label className="form-label form_lable">{t('enterCurrentPw')}</label>
                                {/* 현재 비밀번호 입력 */}
                                <input
                                    type="password"
                                    className="form-control inputField"
                                    placeholder={t('pwPlaceholder')}
                                    value={info.old_pswd}
                                    onChange={(e) =>
                                        setInfo((prev) => ({ ...prev, old_pswd: e.target.value }))
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row pt24">
                        <div className="col-12 col-md-12">
                            <div className="form_row">
                                <label className="form-label form_lable">{t('enterNewPw')}</label>
                                {/* 신규 비밀번호 입력 */}
                                <input
                                    type="password"
                                    className="form-control inputField"
                                    placeholder= {t('pwPlaceholder2')}
                                    value={info.new_pswd}
                                    onChange={(e) =>
                                        setInfo((prev) => ({ ...prev, new_pswd: e.target.value }))
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row pt24">
                        <div className="col-12 col-md-12">
                            <div className="form_row">
                                <label className="form-label form_lable">{t('rePwLabel')}</label>
                                {/* 비밀번호 재입력 */}
                                <input
                                    type="password"
                                    className="form-control inputField"
                                    placeholder={t('reenterPw')}
                                    value={passwordAgain}
                                    onChange={(e) => setPasswordAgain(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row pt30">
                        <div className="col-12 col-md-12 d-flex align-items-center justify-content-center">
                            <button
                                className={`all_btn ${isFormValid ? 'blue_btn' : 'disable_btn'} width_137`}
                                onClick={handleSubmit}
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

export default PasswordChangeModal;
