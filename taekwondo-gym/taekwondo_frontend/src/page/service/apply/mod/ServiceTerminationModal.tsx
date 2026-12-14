import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { useTranslation } from 'react-i18next';

const ServiceTerminationModal = () => {

    const { t } = useTranslation();

    const { resetModal } = useModal();

    const handleClose = () => resetModal(1);
    const handleTermination = () => resetModal(1);

    return <>
        <Modal.Body className='custom_popup list_screen_failed_popup'>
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
                <h2 className='mb-0'>
                    {t('confirmServiceCancellation1')} <br /> {t('confirmServiceCancellation2')}
                </h2>
                <div className='custom_popup_detail'>
                    <p>{t('confirmServiceCancellation3')}</p>
                </div>
                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleClose}>{t('cancelButt')}</button>
                    <button className='all_btn red_btn width_95 height_46 ml10' onClick={handleTermination}>{t('cancelService')}</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default ServiceTerminationModal;