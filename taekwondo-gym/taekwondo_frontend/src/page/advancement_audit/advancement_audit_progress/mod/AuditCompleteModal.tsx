import { Modal } from "react-bootstrap"
import { useModal } from "../../../../common/hooks/useModal";
import useGoToNavigation from "../../../../common/hooks/useGoToNavigation";
import { PostV1PromTargetStudentListFormItemNew } from "../../../../interface/stamp_advancement_management";
import { useTranslation } from 'react-i18next';

const AuditCompleteModal = ({ students }: { students: PostV1PromTargetStudentListFormItemNew[] }) => {

    const { t } = useTranslation();

    const { resetModal } = useModal();
    const { goToNavigation } = useGoToNavigation();

    const handleClose = () => resetModal(1);

    const handleGoToLast = () => goToNavigation('advancement_audit/audit/result/last', { state: { students } }, true);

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
                    {t('confirmCompleteExam1')}<br />{t('confirmCompleteExam2')}
                </h2>
                <div className='custom_popup_detail'>
                    <p>
                        {t('confirmCompleteExamComment1')} <span>[A]</span>{t('confirmCompleteExamComment2')}
                        {t('confirmCompleteExamComment3')}<br /><br />
                        {t('confirmCompleteExamComment4')}<br />
                        {t('confirmCompleteExamComment5')}
                    </p>
                </div>
                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleClose}>{t('cancelButt')}</button>
                    <button className='all_btn blue_btn width_123 height_46 ml10' onClick={handleGoToLast}>{t('completeExam')}</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default AuditCompleteModal;