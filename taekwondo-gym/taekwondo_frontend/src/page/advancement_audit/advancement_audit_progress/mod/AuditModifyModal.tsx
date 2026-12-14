import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import useGoToNavigation from "../../../../common/hooks/useGoToNavigation";
import { useTranslation } from 'react-i18next';

const AuditModifyModal = () => {

    const { t } = useTranslation();

    const { resetModal } = useModal();
    const { goToNavigation } = useGoToNavigation();

    const handleClose = () => resetModal(1);

    const handleGoToLast = () => goToNavigation('advancement_audit/audit/result/last', {}, true);

    return <>
        <Modal
            className="pm_deletion_popup promotion_examination_popup exit_during_review"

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
                    <h2 className='mb-0 line_height_24'>
                        {t('confirmEditExamCandidate')}
                    </h2>
                    <div className='custom_popup_detail'>
                        <p className='color_blue'>{t('examStopComment1')}</p>
                        <p>{t('examStopComment2')}
                            <br /> {t('examStopComment3')}
                        </p>
                    </div>
                    <div className='custom_table_btn pt30'>
                        <button className='all_btn light_blue_btn width_64 height_46'>{t('cancelButt')}</button>
                        <button className='all_btn blue_btn width_186 height_46 ml10'>{t('saveAndStopExam')}</button>
                    </div>
                </div>
            </Modal.Body>
        </Modal></>
}

export default AuditModifyModal;
