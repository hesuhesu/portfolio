import { Modal } from "react-bootstrap";
import useGoToNavigation from "../../../../common/hooks/useGoToNavigation";
import { useModal } from "../../../../common/hooks/useModal";
import { PostV1PromTargetStudentListFormItem } from "../../../../interface/stamp_advancement_management";
import { useTranslation } from 'react-i18next';

const StudentTestModal = ({ selectedIds }: { selectedIds: PostV1PromTargetStudentListFormItem[] }) => {

    const { t } = useTranslation();

    const { goToNavigation } = useGoToNavigation();
    const { resetModal } = useModal();

    const handleClose = () => resetModal(1);
    const handleAuditStart = () => {
        console.log("selectedIds : ", selectedIds);
        goToNavigation('advancement_audit/advancement/audit/progress', { state: { selectedIds } }, false);
    }
    return <>
        <Modal.Body>
            <button className="btn btn-default p-0 position-absolute right-20px" onClick={handleClose}><img src={`/assets/icons/btn_modal_close.png`} alt="" /></button>
            <div className="modal_alert_wrap">
                <h3>{t('confirmStartSelectedExam1')}<br />
                    {t('confirmStartSelectedExam2')}</h3>
                <div className="box_selected_cand">
                    <div>{t('selectedCount')}</div>
                    <div>
                        <div>{selectedIds?.length}<span>{t('peopleCount')}</span></div>
                    </div>
                </div>
                <div className="btn_wrapper">
                    <button className="btn btn-secondary w-64px" onClick={handleClose}>{t('cancelButt')}</button>
                    <button className="btn btn-primary w-128px" onClick={handleAuditStart}>{t('startExam2')}</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default StudentTestModal;