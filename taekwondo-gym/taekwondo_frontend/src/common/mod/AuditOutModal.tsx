import { Modal } from 'react-bootstrap';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { useTranslation } from 'react-i18next';

// handleModal({
//                 isOpen: true,
//                 noHeader: true,
//                 modalSize: 'md',
//                 className: 'pm_deletion_popup promotion_examination_popup',
//                 contents: <AuditOutModal href={href}/>,
//                 type: '',
//             })
const AuditOutModal = ({ href, boolean }: { href: string, boolean?: boolean }) => {

    const { t } = useTranslation();

    const { goToNavigation } = useGoToNavigation();
    const { resetModal } = useModal();

    const handleClose = () => resetModal(1);
    const handleGoToOut = () => goToNavigation(href, {}, boolean ?? false);

    return (
        <>
            <Modal.Body className="custom_popup list_screen_failed_popup">
                <button className="btn btn-default p-0 position-absolute end-0 top-0 m-3" onClick={handleClose}>
                    <img alt="닫기" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`} />
                </button>
                <div className="custom_popup_body">
                    <h2 className="mb-0"> {t('confirmExit')} </h2>
                    <div className="custom_popup_detail">
                        <p>
                            {t('confirmExitComment1')}<br />
                            {t('confirmExitComment2')} <span>{t('confirmExitComment3')}</span> {t('confirmExitComment4')}
                            <span>{t('confirmExitComment5')}</span> {t('confirmExitComment6')}
                        </p>
                    </div>
                    <div className="custom_table_btn pt30">
                        <button className="all_btn light_blue_btn width_64 height_46" onClick={handleClose}>
                            {t('cancelButt')}
                        </button>
                        <button
                            className="all_btn blue_btn width_123 height_46 ml10"
                            onClick={handleGoToOut}
                        >
                            {t('exitButt')}
                        </button>
                    </div>
                </div>
            </Modal.Body>
        </>
    )
};

export default AuditOutModal;
