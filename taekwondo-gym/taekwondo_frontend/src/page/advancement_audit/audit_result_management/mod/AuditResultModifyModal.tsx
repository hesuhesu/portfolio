import { Modal } from "react-bootstrap";
import { useModal } from "../../../../common/hooks/useModal";
import { PostV1StudentResultSelectSaveFormInfo } from "../../../../interface/student_audit_management";
import dayjs from "dayjs";
import { usePostV1StudentAuditUpdate } from "../../../../hooks/student_advancement_management/usePostV1StudentAuditUpdate";
import { useGetV1StudentStudentPhotoView } from '../../../../hooks/student_management/useGetV1StudentStudentPhotoView';
import CommonModal from "../../../../common/mod/CommonModal";
import { useState } from "react";
import { useTranslation } from 'react-i18next';

const AuditResultModifyModal = ({ data }: { data: PostV1StudentResultSelectSaveFormInfo }) => {

    const { t } = useTranslation();

    const { resetModal, handleModal } = useModal();
    const [itemList, setItemList] = useState(data?.ITEM_LIST || []);
    const { data: getV1StudentStudentPhotoView } = useGetV1StudentStudentPhotoView({ gym_id: data?.GYM_ID, student_id: data?.STUDENT_ID, gym_user_img: data?.GYM_USER_IMG });
    const { mutate: postV1StudentAuditUpdate } = usePostV1StudentAuditUpdate();

    const handleClose = () => resetModal(1);

    const handleModify = () => {
        const paramList = data?.ITEM_LIST.map(i => ({
            // audit_result_item_seq: i.AUDIT_RESULT_ITEM_SEQ,
            result_item: i.RESULT_ITEM,
            result_item_cn: i.RESULT_ITEM_CN,
            result_item_step: i.RESULT_ITEM_STEP,
            result_item_sc: i.RESULT_ITEM_SC
        }));

        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'invite_confirmation_alert',
            modalSize: 'md',
            contents: <CommonModal
                title={t('editStudentExamResult')}
                content={t('confirmApplySelectedScore')}
                callback={() => postV1StudentAuditUpdate({
                    g_master_id: data?.G_MASTER_ID ?? null,
                    gym_id: data?.GYM_ID,
                    gym_user_seq: data?.GYM_USER_SEQ,
                    student_id: data?.STUDENT_ID,
                    audit_result_id: data?.AUDIT_RESULT_ID,
                    result_dan: data?.RESULT_DAN,
                    result_poom: data?.RESULT_POOM,
                    result_geub: data?.RESULT_GEUB,
                    items: paramList
                })} />,
            type: ''
        })
    }

    const handleScoreChange = (index: number, newScore: string) => {
        const updated = [...itemList];
        updated[index].RESULT_ITEM_SC = newScore;
        setItemList(updated);
    };

    const getScoreMap = (steps: string) => {
        const stepArr = steps.split(',');
        const scoreMap: Record<string, number> = {};
        if (stepArr.length === 5) {
            ['A', 'B', 'C', 'D', 'F'].forEach((key, i) => {
                scoreMap[key] = [90, 80, 70, 60, 0][i];
            });
        } else if (stepArr.length === 3) {
            ['A', 'B', 'F'].forEach((key, i) => {
                scoreMap[key] = [90, 75, 0][i];
            });
        }
        return scoreMap;
    };

    const calculateResult = () => {
        let totalScore = 0;
        let validItemCount = 0;
        let fCount = 0;
        let dCount = 0;

        itemList.forEach((audit) => {
            const scoreMap = getScoreMap(audit.RESULT_ITEM_STEP);
            const score = scoreMap[audit.RESULT_ITEM_SC] ?? 0;
            totalScore += score;
            validItemCount += 1;

            if (audit.RESULT_ITEM_SC === 'F') fCount++;
            if (audit.RESULT_ITEM_SC === 'D') dCount++;
        });

        const avgScore = validItemCount > 0 ? totalScore / validItemCount : 0;
        const stepsExample = itemList[0]?.RESULT_ITEM_STEP ?? '';
        let isPassed = false;

        if (stepsExample.includes('D')) {
            isPassed = avgScore >= 70 && fCount <= 1 && !(fCount === 1 && dCount >= 1);
        } else {
            isPassed = fCount === 0 && avgScore > 70;
        }

        return { avgScore, isPassed };
    };

    const { avgScore, isPassed } = calculateResult();

    const url = (getV1StudentStudentPhotoView instanceof Blob)
        ? URL.createObjectURL(getV1StudentStudentPhotoView)
        : undefined;

    return <>

        <Modal.Body className='custom_popup list_screen_failed_popup'>
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt="close"
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>

            <div className='custom_popup_body'>
                <h2 className='mb-0'>
                    {t('editExamResult')}
                </h2>

                <div className='custom_popup_detail'>
                    <div className='list_screen_failed_popup_box'>
                        <div className='ls_failed_popup_box_header'>
                            <ul>
                                <li>
                                    <div className='ls_failed_popup_box_header_detail'>
                                        <div className='ls_failed_popup_img'>
                                            {url ?
                                                <img alt="" src={url} />
                                                :
                                                <img
                                                    alt=""
                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                                />
                                            }

                                        </div>
                                        <h3>{data?.GYM_USER_NAME}</h3>
                                    </div>
                                </li>
                                <li>
                                    <div className='ls_failed_popup_box_header_detail'>
                                        <span>{t('birthDayLabel')}</span>
                                        <strong>{dayjs(data?.GYM_USER_BRTH_YMD).format('YYYY.MM.DD')}</strong>
                                    </div>
                                </li>
                                <li>
                                    <div className='ls_failed_popup_box_header_detail'>
                                        <span>{t('currentLevel')}</span>
                                        <strong>{data?.GYM_USER_DAN !== 0 && data?.GYM_USER_DAN + t('dan')}{data?.GYM_USER_POOM !== 0 && data?.GYM_USER_POOM + t('poom')}{data?.GYM_USER_GEUB !== 0 && data?.GYM_USER_GEUB}{t('geub')}</strong>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className='ls_failed_popup_box_body'>
                            <ul>
                                {itemList.map((item, idx) => {
                                    const scoreMap = getScoreMap(item.RESULT_ITEM_STEP);
                                    const steps = Object.keys(scoreMap); // eg. ['A', 'B', 'C', 'D', 'F']

                                    return (
                                        <li key={item.AUDIT_RESULT_ITEM_SEQ}>
                                            <div className='ls_failed_popup_box_body_detail'>
                                                <h4>{item.RESULT_ITEM}</h4>
                                                <div className='alphabet_digits_box_main'>
                                                    {steps.map((step) => (
                                                        <div
                                                            key={step}
                                                            className='alphabet_digits_box_li'
                                                            onClick={() => handleScoreChange(idx, step)}
                                                        >
                                                            <div className={`alphabet_digits_box ${item.RESULT_ITEM_SC === step ? 'active' : ''}`}>
                                                                <span>{step}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    <div className='list_screen_review_result'>
                        <h4>{t('finalExamResult')}</h4>
                        <div className='d-flex align-items-center'>
                            <button className='all_btn width_93 height_38 fs14 p10 bg_gray3 border-0 my_result_btn'>
                                {t('score')}
                                <span>{Math.round(avgScore) === 90 ? t('perfectScore') : `${Math.round(avgScore)}${t('scorePoint')}`}</span>
                            </button>
                            <button className={`all_btn width_120 height_38 fs14 p10 ml10 my_result_btn ${isPassed ? 'blue_btn' : 'red_btn'}`}>
                                {isPassed ? t('pass') : t('fail')}
                            </button>
                        </div>
                    </div>
                </div>

                <div className='custom_table_btn pt30'>
                    <button className='all_btn light_blue_btn width_64 height_46' onClick={handleClose}>{t('cancelButt')}</button>
                    <button className='all_btn blue_btn width_92 height_46 ml10' onClick={handleModify}>{t('editCompleted')}</button>
                </div>
            </div>
        </Modal.Body>
    </>
}

export default AuditResultModifyModal;