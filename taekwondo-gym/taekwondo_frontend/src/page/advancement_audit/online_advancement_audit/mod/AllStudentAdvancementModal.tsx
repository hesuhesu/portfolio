import { Modal } from "react-bootstrap";
import { useTranslation } from 'react-i18next';

const AllStudentAdvancementModal = () => {

    const { t } = useTranslation();

    return <>
        <Modal
            className="pm_deletion_popup promotion_examination_popup"
            backdrop={true}
            centered
        >
            <Modal.Body className='custom_popup list_screen_failed_popup'>
                <button
                    className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                >
                    <img
                        alt=""
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                    />
                </button>

                <div className='custom_popup_body'>
                    <h2 className='mb-0'>
                        {t('confirmBulkPromotion1')} <br />{t('confirmBulkPromotion2')}
                    </h2>
                    <div className='custom_popup_detail'>
                        <p>{t('confirmBulkPromotionComment1')}&nbsp;<span>{t('confirmBulkPromotionComment2')}</span>{t('confirmBulkPromotionComment3')}&nbsp;<span>{t('confirmBulkPromotionComment4')}</span>
                            <br />
                            {t('confirmBulkPromotionComment5')}</p>
                    </div>
                    <div className='custom_table_btn pt30'>
                        <button className='all_btn light_blue_btn width_64 height_46'>{t('cancelButt')}</button>
                        <button className='all_btn blue_btn width_123 height_46 ml10'>{t('viewResults')}</button>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    </>
}

export default AllStudentAdvancementModal;