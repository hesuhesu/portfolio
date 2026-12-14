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
import { PostV1MyAdmSelectForm } from '../../../../interface/account';
import { useTranslation } from 'react-i18next';

interface PasswordStructure {
    old_pswd: string;
    new_pswd: string;
}

const PasswordChangeModal = ({ data }: { data: PostV1MyAdmSelectForm }) => {

    const { t } = useTranslation();

    const showToast = useSetAtom(showToastAtom);
    const { resetModal } = useModal();
    const handleErrorCode = useHandleErrorCode();
    const [authMode, setAuthMode] = useState<number>(0); // 0: 아직, 1: 보냄, 2: 인증 완료
    const [info, setInfo] = useState<PasswordStructure>({
        old_pswd: '',
        new_pswd: ''
    });
    const { mutate: postV1MyUpdatePwd } = usePostV1MyUpdatePwd(t('pwUpdateSuccess')); // 비밀번호 변경

    const handleClose = () => resetModal(1);

    // 비밀번호 변경
    const handleSubmit = () => {
        if (info?.new_pswd !== info?.old_pswd) {
            showToast({
                string: t('NotMatchPwd'),
                type: 1
            })
            return;
        }
        // postV1MyUpdatePwd({}, {
        //     onSuccess: (res) => {
        //         if (Number(res?.data?.code) === 1000) resetModal(1);
        //     }
        // });
    };

    const isFormValid =
        info.old_pswd.trim() !== '' && 1
    info.new_pswd.trim() !== '';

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

                    <div className="row pt24">
                        <div className="col-12 col-md-12">
                            <div className="form_row">
                                <label className="form-label form_lable">{t('enterNewPw')}</label>
                                {/* 신규 비밀번호 입력 */}
                                <input
                                    type="password"
                                    className="form-control inputField"
                                    placeholder={t('enterNewPw')}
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
                                <label className="form-label form_lable">{t('rePwLabel')}</label>
                                {/* 비밀번호 재입력 */}
                                <input
                                    type="password"
                                    className="form-control inputField"
                                    placeholder={t('pwPlaceholder2')}
                                    value={info.new_pswd}
                                    onChange={(e) =>
                                        setInfo((prev) => ({ ...prev, new_pswd: e.target.value }))
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row pt30">
                        <div className="col-12 col-md-12 d-flex align-items-center justify-content-center">
                            <button
                                className={`all_btn ${isFormValid ? 'blue_btn' : 'disable_btn'} width_137`}
                                onClick={handleSubmit}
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
