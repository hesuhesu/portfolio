import { useLocation } from "react-router-dom";
import { PostV1PromTargetStudentListFormItemNew } from "../../../interface/stamp_advancement_management";
import { useModal } from "../../../common/hooks/useModal";
import AuditModal from "./mod/AuditModal";
import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { useStudentPhotos } from "../../../hooks/student_advancement_management/useStudentPhotos";
import AuditAllCompleteModal from "./mod/AuditAllCompleteModal";
import { useTranslation } from 'react-i18next';

export interface AuditItem {
    SYSTEM_SEQ: number;
    AUDIT_ITEM_SEQ: number;
    AUDIT_ITEM: string;
    AUDIT_CN: string;
    AUDIT_STEP: string;
    AUDIT_SC: string;
}


const AuditResultLast = () => {

    const { t, i18n } = useTranslation();

    const { handleModal } = useModal();
    const location = useLocation();
    const initialStudents = location.state?.state?.students || [] as PostV1PromTargetStudentListFormItemNew[];
    const [students, setStudents] = useState<PostV1PromTargetStudentListFormItemNew[]>(initialStudents);

    const rawPhotoQueries = useStudentPhotos(students);
    // Attach studentId to each photo query result if possible
    const photoQueries = useMemo(() => {
        if (!students) return [];
        return rawPhotoQueries.map((query, idx) => ({
            ...query,
            studentId: students?.[idx]?.STUDENT_ID ?? '',
        }));
    }, [rawPhotoQueries, students]);

    const handleConfirm = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'pm_deletion_popup promotion_examination_popup',
            modalSize: 'md',
            contents: <AuditModal students={students} />,
            type: ''
        });
    };

    const handleAllComplete = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'pm_deletion_popup promotion_examination_popup batch_pass_processing',
            modalSize: 'md',
            contents: <AuditAllCompleteModal students={students} />,
            type: ''
        });
    }

    const handleScoreChange = (studentIdx: number, auditIdx: number, newScore: string) => {
        setStudents(prev => {
            const updated = [...prev];
            const targetStudent = { ...updated[studentIdx] };
            const itemList: AuditItem[] = Array.isArray(targetStudent.ITEM_LIST) ? [...targetStudent.ITEM_LIST] as AuditItem[] : [];

            itemList[auditIdx] = {
                ...itemList[auditIdx],
                AUDIT_SC: newScore,
            };

            updated[studentIdx] = {
                ...targetStudent,
                ITEM_LIST: itemList as any, // Cast to any to bypass the type error, or update the type definition to AuditItem[]
            };

            return updated;
        });
    };

    const getRankText = (student: PostV1PromTargetStudentListFormItemNew) => {
        const dan = student.GYM_USER_DAN ?? 0;
        const poom = student.GYM_USER_POOM ?? 0;
        const geub = student.GYM_USER_GEUB ?? 0;

        if (dan === 0 && poom === 0) return t('noDanNoPoom');
        if (dan > 0) return `${dan}${t('dan')}`;
        if (poom > 0) return `${poom}${('poom')}`;
        return geub > 0 ? `${geub}${t('geub')}` : '';
    };

    const groupedStudents = useMemo(() => {
        const map = new Map<string, PostV1PromTargetStudentListFormItemNew[]>();
        students.forEach((student) => {
            const rank = getRankText(student);
            if (!map.has(rank)) {
                map.set(rank, []);
            }
            map.get(rank)?.push(student);
        });
        return map;
    }, [students]);

    // 정렬 우선순위
    const getRankOrder = (rank: string): number => {

        const unitMap = {
            ko: ['단', '품'],
            en: ['Dan', 'Poom'],
        };

        const units = unitMap[i18n.language as keyof typeof unitMap] || unitMap.ko;
        const regex = new RegExp(`^(\\d+)(${units.join('|')})$`);

        if (rank === t('noDanNoPoom')) return 0;
        const match = rank.match(regex);
        // const match = rank.match(/^(\d+)(단|품)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            const type = match[2];
            if (type === t('poom')) return 100 + num; // 1품 = 101, 2품 = 102 ...
            if (type === t('dan')) return 200 + num; // 1단 = 201, 2단 = 202 ...
        }

        return 999; // 기타는 맨 뒤
    };

    const sortedGroups = useMemo(() => {
        return Array.from(groupedStudents.entries()).sort(
            ([rankA], [rankB]) => getRankOrder(rankA) - getRankOrder(rankB)
        );
    }, [groupedStudents]);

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

    return (
        <div className="body-box">
            <div className="promotion_examination online_promotion_review_result">
                <div className="promotion_examination_header">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="promotion_examination_header_links" />
                        <div className="promotion_examination_header_btn">
                            <button className="all_btn blue_btn height_46 width_92" onClick={handleConfirm}>
                                {t('examConfirm')}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="promotion_examination_body">
                    <div className="promotion_examination_body_inner">
                        <div className="promotion_examination_body_header">
                            <p>{t('numberOfExaminers')} <strong>{students.length}</strong><span className='color_gray'>{t('peopleCount')}</span></p>
                            <div className="d-flex align-items-center">
                                <button className="all_btn height_38 width_108 p10 fs14 ml10" onClick={handleAllComplete}>{t('bulkPassProcessing2')}</button>
                            </div>
                        </div>
                        {sortedGroups.map(([rank, groupStudents]) => (
                            <div key={rank} className="mb-20px">
                                <div className="review_result_class_items mt-30px mb-20px">
                                    <p>{t('level')} <span>{rank}</span></p>
                                </div>
                                <div className="promotion_examination_reviewer_list">
                                    <ul>
                                        {groupStudents.map((student, studentIdx) => {
                                            const itemList = Array.isArray(student.ITEM_LIST) ? student.ITEM_LIST : [];

                                            // 점수 계산 및 조건 체크
                                            let totalScore = 0;
                                            let validItemCount = 0;
                                            let fCount = 0;
                                            let dCount = 0;

                                            itemList.forEach((audit) => {
                                                const scoreMap = getScoreMap(audit.AUDIT_STEP);
                                                const score = scoreMap[audit.AUDIT_SC] ?? 0;
                                                totalScore += score;
                                                validItemCount += 1;

                                                if (audit.AUDIT_SC === 'F') fCount++;
                                                if (audit.AUDIT_SC === 'D') dCount++;
                                            });

                                            const avgScore = validItemCount > 0 ? totalScore / validItemCount : 0;

                                            let isPassed = false;
                                            const stepsExample = itemList[0]?.AUDIT_STEP ?? '';
                                            if (stepsExample.includes('D')) {
                                                // A,B,C,D,F 타입
                                                isPassed = avgScore >= 70 && fCount <= 1 && !(fCount === 1 && dCount >= 1);
                                            } else {
                                                // A,B,F 타입
                                                isPassed = fCount === 0 && avgScore > 70;
                                            }

                                            const query = photoQueries.find(
                                                (q: any) => q.data?.studentId === student.STUDENT_ID
                                            );
                                            const blobUrl = useMemo(() => {
                                                if (!query?.data?.blob) return undefined;
                                                return URL.createObjectURL(query.data.blob);
                                            }, [query?.data?.blob]);

                                            return (
                                                <li key={student.STUDENT_ID}>
                                                    <div className="promotion_examination_reviewer_box">
                                                        <div className='promotion_examination_reviewer_box_header'>
                                                            <div className="d-flex align-items-center">
                                                                <div className="p_exam_reviewer_box_header">
                                                                    <div className="p_exam_reviewer_box_img">
                                                                        {blobUrl ?
                                                                            <img
                                                                                alt=""
                                                                                src={blobUrl}
                                                                            />
                                                                            :
                                                                            <img
                                                                                alt=""
                                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/table_list_img1.png`}
                                                                            />
                                                                        }
                                                                    </div>
                                                                    <h4>{student.GYM_USER_NAME}</h4>
                                                                </div>
                                                                <div className='list_view_birth_date_main'>
                                                                    <div className='list_view_birth_date_li'>
                                                                        <div className="list_view_birth_date">
                                                                            <span>{t('birthDayLabel')}</span>
                                                                            <strong>{dayjs(student.GYM_USER_BRTH_YMD).format('YYYY. MM. DD')}</strong>
                                                                        </div>
                                                                    </div>
                                                                    <div className='list_view_birth_date_li'>
                                                                        <div className="list_view_birth_date">
                                                                            <span>{t('currentLevel')}</span>
                                                                            <strong>{student.GYM_USER_DAN !== 0 && student.GYM_USER_DAN + `${t('dan')} / `}{student.GYM_USER_POOM !== 0 && student.GYM_USER_POOM + `${t('poom')} / `}{student.GYM_USER_GEUB !== 0 && student.GYM_USER_GEUB}{t('geub')}</strong>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='d-flex align-items-center'>
                                                                <button className='all_btn width_120 height_38 fs14 p10 bg_gray3 border-0'>
                                                                    {t('score')}
                                                                    <span className='color_blue pl10'>{Math.round(avgScore) === 90 ? t('perfectScore') : `${Math.round(avgScore)}${t('scorePoint')}`}</span>
                                                                </button>
                                                                <button className={`all_btn ${isPassed ? 'blue_btn' : 'red_btn'} width_65 height_38 fs14 p10 ml10`}>
                                                                    {isPassed ? t('pass') : t('fail')}
                                                                </button>
                                                            </div>
                                                        </div>

                                                        <div className="ls_failed_popup_box_body">
                                                            <ul>
                                                                {itemList.map((audit, auditIdx) => (
                                                                    <li key={audit.AUDIT_ITEM_SEQ}>
                                                                        <div className="ls_failed_popup_box_body_detail">
                                                                            <h4>{audit.AUDIT_ITEM}</h4>
                                                                            <div className="alphabet_digits_box_main">
                                                                                {audit.AUDIT_STEP.split(',').map((step: string) => (
                                                                                    <div className="alphabet_digits_box_li" key={step}>
                                                                                        <button
                                                                                            className={`alphabet_digits_box ${audit.AUDIT_SC === step ? 'active' : ''}`}
                                                                                            onClick={() => handleScoreChange(studentIdx, auditIdx, step)}
                                                                                        >
                                                                                            <span>{step}</span>
                                                                                        </button>
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuditResultLast;