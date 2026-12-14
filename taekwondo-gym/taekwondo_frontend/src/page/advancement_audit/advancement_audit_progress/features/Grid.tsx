import dayjs from "dayjs";
import { AuditItems, PostV1PromTargetStudentListFormItemNew } from "../../../../interface/stamp_advancement_management";
import { Dispatch, SetStateAction } from "react";
import useGoToNavigation from "../../../../common/hooks/useGoToNavigation";
import { useModal } from "../../../../common/hooks/useModal";
import { showToastAtom } from "../../../../common/state";
import { useSetAtom } from "jotai";
import { useTranslation } from 'react-i18next';

const Grid = ({
    students,
    setStudents,
    selectedAuditItem,
    photoQueries,
}: {
    students: PostV1PromTargetStudentListFormItemNew[];
    setStudents: Dispatch<SetStateAction<PostV1PromTargetStudentListFormItemNew[]>>;
    selectedAuditItem: string | null;
    photoQueries: any;
}) => {

    const { t } = useTranslation();

    const showToast = useSetAtom(showToastAtom);
    const { goToNavigation } = useGoToNavigation();

    const handleDelete = (item: PostV1PromTargetStudentListFormItemNew) => {
        if (students.length <= 1) {
            showToast({
                string: t('allExaminersDeleted'),
                type: 1,
            });
            goToNavigation('advancement_audit/online/advancement/audit', {}, true);
            return;
        }
        setStudents((prev) =>
            prev.filter((student) => student.STUDENT_ID !== item.STUDENT_ID)
        );
    };

    const handleStepClick = (student: PostV1PromTargetStudentListFormItemNew, step: string) => {
        setStudents((prevStudents: PostV1PromTargetStudentListFormItemNew[]) =>
            prevStudents.map((s) => {
                if (s.STUDENT_ID === student.STUDENT_ID && Array.isArray(s.ITEM_LIST)) {
                    const updatedItemList = s.ITEM_LIST.map((auditItem: AuditItems) => {
                        if (auditItem.AUDIT_ITEM === selectedAuditItem) {
                            return { ...auditItem, AUDIT_SC: step };
                        }
                        return auditItem;
                    });
                    return { ...s, ITEM_LIST: updatedItemList as typeof s.ITEM_LIST };
                }
                return s;
            })
        );
    };

    return (
        <ul>
            {students?.map((item) => {
                const selectedAudit = Array.isArray(item.ITEM_LIST)
                    ? item.ITEM_LIST.find(
                        (auditItem: AuditItems) => auditItem.AUDIT_ITEM === selectedAuditItem
                    )
                    : undefined;

                if (!selectedAudit) return null;

                // const stepList = selectedAudit.AUDIT_STEP?.split(",") ?? [];

                const query = photoQueries.find(
                    (q: any) => q.data?.studentId === item.STUDENT_ID
                );
                const blobUrl = query?.data?.blob ? URL.createObjectURL(query.data.blob) : undefined;

                return (
                    <li key={item.GYM_USER_SEQ}>
                        <div className="promotion_examination_reviewer_box">
                            <div className="csd_cross_icon">
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                    onClick={() => handleDelete(item)}
                                />
                            </div>
                            <div className="p_exam_reviewer_box_header">
                                <div className="p_exam_reviewer_box_img">
                                    {blobUrl ?
                                        <img
                                            alt=""
                                            src={blobUrl}
                                        /> :
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                        />
                                    }
                                </div>
                                <h4>{item.GYM_USER_NAME}</h4>
                                <p>{dayjs(item.GYM_USER_BRTH_YMD).format("YYYY. MM. DD")}</p>
                            </div>
                            <div className="p_exam_reviewer_box_body">
                                <div className="p_exam_reviewer_box_body_detail">
                                    <span>
                                        {item.GYM_USER_DAN !== 0 && item.GYM_USER_DAN +t('dan')+" / "}
                                        {item.GYM_USER_POOM !== 0 && item.GYM_USER_POOM +t('poom') +" / "}
                                        {item.GYM_USER_GEUB}{t('geub')}
                                    </span>

                                    <div className="polygone_group_icon">
                                        <img
                                            alt=""
                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/polygone_group_icon.png`}
                                        />
                                    </div>

                                    <strong>
                                        {item.NEXT_DAN !== "0" && item.NEXT_DAN !== null && item.NEXT_DAN + t('dan')+" / "}
                                        {item.NEXT_POOM !== "0" && item.NEXT_POOM !== null && item.NEXT_POOM + t('poom')+" / "}
                                        {item.NEXT_GEUB !== "0" && item.NEXT_GEUB !== null && item.NEXT_GEUB + t('geub')}
                                    </strong>
                                </div>
                            </div>
                            <div className="p_exam_reviewer_box_footer">
                                <div className="alphabet_digits_box_main">
                                    {["A", "B", "C", "D", "F"].map((step) => (
                                        <div className="alphabet_digits_box_li" key={step}>
                                            <div
                                                className={`alphabet_digits_box ${selectedAudit?.AUDIT_SC === step ? "active" : ""
                                                    }`}
                                                onClick={() => handleStepClick(item, step)}
                                                style={{ cursor: "pointer" }}
                                            >
                                                <span>{step}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
};

export default Grid;
