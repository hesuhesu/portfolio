import { Modal } from "react-bootstrap"
import { useModal } from "../../../common/hooks/useModal"
import { useTranslation } from 'react-i18next';

const OutModal = () => {

    const { t } = useTranslation();

    const { resetModal } = useModal();

    const handleCancel = () => {
        resetModal(1);
    }

    const handleRegister = () => {
        resetModal(1);
    }

    const handleClose = () =>  {
        resetModal(1);
    }

    return <>
                <Modal.Body>
                    <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleCancel}><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                    <div className="modal_alert_wrap">
                        <h3>{t('confirmExit')}</h3>
                        <p>{t('gymInfoRegisterWarning1')}<br />
                            {t('gymInfoRegisterWarning2')}</p>
                        <div className="btn_wrapper">
                            <button className="btn btn-secondary w-80px" onClick={handleClose}>{t('exitButt')}</button>
                            <button className="btn btn-primary w-130px" onClick={handleRegister}>{t('registerInfo')}</button>
                        </div>
                    </div>
                </Modal.Body>
    </>
}

export default OutModal;