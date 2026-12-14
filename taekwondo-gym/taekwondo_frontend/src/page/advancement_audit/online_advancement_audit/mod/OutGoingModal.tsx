import { Modal } from "react-bootstrap"
import { useTranslation } from 'react-i18next';

const OutGoingModal = () => {

    const { t } = useTranslation();

    return <>
        <Modal className="modal_alert" centered>
            <Modal.Body>
                <button className="btn btn-default p-0 position-absolute right-20px" ><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} alt="" /></button>
                <div className="modal_alert_wrap">
                    <h3>{t('confirmExit')}</h3>
                    <p>
                        <a className="link-primary" href={'/#'}>{t('resetItemComment1')}</a>{t('resetItemComment2')}<br />
                        {t('resetItemComment3')}
                    </p>
                    <div className="btn_wrapper">
                        <button className="btn btn-secondary w-123px">{t('continueSelection')}</button>
                        <button className="btn btn-primary w-80px">{t('exitButt')}</button>
                    </div>
                </div>
            </Modal.Body>
        </Modal></>
}

export default OutGoingModal;