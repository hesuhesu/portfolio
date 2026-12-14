import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import useGoToNavigation from "../../../../common/hooks/useGoToNavigation";
import { PostV1PromTargetStudentListFormItemNew } from "../../../../interface/stamp_advancement_management";
import { usePostV1StudentAuditInsert } from "../../../../hooks/student_advancement_management/usePostV1StudentAuditInsert";
import { gymInfo, jwtInfo } from "../../../../common/state";
import { useAtomValue } from "jotai";
import { useTranslation } from 'react-i18next';

const AuditAllCompleteModal = ({ students }: { students: PostV1PromTargetStudentListFormItemNew[] }) => {

    const { t } = useTranslation();

    const gym = useAtomValue(gymInfo);
    const jwt = useAtomValue(jwtInfo);
    const { resetModal } = useModal();
    const { goToNavigation } = useGoToNavigation();
    const { mutate: postV1StudentAuditInsert } = usePostV1StudentAuditInsert();

    const handleClose = () => resetModal(1);

    const handleGoToAuditResult = () => {
        students.forEach((student, index) => {
            if (!Array.isArray(student.ITEM_LIST)) return;

            const items = student.ITEM_LIST.map((item) => ({
                result_item: item.AUDIT_ITEM,
                result_item_cn: item.AUDIT_CN,
                result_item_step: item.AUDIT_STEP,
                result_item_sc: "A", // 일괄 A 처리
            }));

            postV1StudentAuditInsert({
                g_master_id: jwt?.sub ?? null,
                gym_id: gym?.gymId ?? null,
                gym_user_seq: student.GYM_USER_SEQ ?? null,
                student_id: String(student.STUDENT_ID),
                system_seq: student.ITEM_LIST?.[0]?.SYSTEM_SEQ,
                items,
            }, {
                onSuccess: () => {
                    if (index === students?.length - 1) goToNavigation('advancement_audit/audit/result/management', {}, true);
                }
            });
        });
    }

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
                <h2 className='mb-0 line_height_24'>
                    {t('confirmBulkPass')}
                </h2>
                <div className='custom_popup_detail'>
                    <p>{t('confirmBulkPassComment1')}<span> [A]</span>{t('confirmBulkPassComment2')}<br />{t('confirmBulkPassComment3')} </p>
                    <p>
                        {t('confirmBulkPassComment4')}
                        <span> {t('confirmBulkPassComment5')}</span> {t('confirmBulkPassComment6')}<br />
                        <span>{t('confirmBulkPassComment7')}</span> {t('confirmBulkPassComment8')} <span>{t('confirmBulkPassComment9')}</span>
                        {t('confirmBulkPassComment10')} <span className='color_red'>{t('confirmBulkPassComment11')}</span>{t('confirmBulkPassComment12')}
                    </p>
                </div>
                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleClose}>{t('cancelButt')}</button>
                    <button className='all_btn blue_btn width_158 height_46 ml10' onClick={handleGoToAuditResult}>{t('bulkPassProcessing')}</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default AuditAllCompleteModal;
