import { useEffect, useMemo, useState } from "react";
import Grid from "./features/Grid";
import List from "./features/List";
import { useLocation } from "react-router-dom";
import { AuditItems, PostV1PromTargetStudentListFormItem, PostV1PromTargetStudentListFormItemNew } from "../../../interface/stamp_advancement_management";
import { useModal } from "../../../common/hooks/useModal";
import AuditCompleteModal from "./mod/AuditCompleteModal";
import AuditAllCompleteModal from "./mod/AuditAllCompleteModal";
import AuditOutModal from "./mod/AuditOutModal";
import { useStudentPhotos } from "../../../hooks/student_advancement_management/useStudentPhotos";
import useGoToNavigation from "../../../common/hooks/useGoToNavigation";
import { showToastAtom } from "../../../common/state";
import { useSetAtom } from "jotai";
import { useTranslation } from 'react-i18next';

const AdvancementAuditProgress = () => {
    // const [showPrompt, confirmNavigation, cancelNavigation] = useCallbackPrompt(true);
    const { t } = useTranslation();

    const { handleModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const { goToNavigation } = useGoToNavigation();
    const location = useLocation();
    const selectedRaw = location.state?.state?.selectedIds || [] as PostV1PromTargetStudentListFormItem[];

    const [mode, setMode] = useState<'grid' | 'list'>('grid');
    const [students, setStudents] = useState<PostV1PromTargetStudentListFormItemNew[]>([]);
    const [uniqueAuditItems, setUniqueAuditItems] = useState<AuditItems[]>([]);

    const [matchedItemCount, setMatchedItemCount] = useState<number>(0);
    // 상태 정의 변경
    const [selectedAuditItem, setSelectedAuditItem] = useState<string | null>(null);

    const rawPhotoQueries = useStudentPhotos(students);
    // Attach studentId to each photo query result if possible
    const photoQueries = useMemo(() => {
        if (!students) return [];
        return rawPhotoQueries.map((query, idx) => ({
            ...query,
            studentId: students?.[idx]?.STUDENT_ID ?? '',
        }));
    }, [rawPhotoQueries, students]);

    // useEffect: 초기 세팅
    useEffect(() => {
        const parsed = selectedRaw.map((student: PostV1PromTargetStudentListFormItem) => {
            let parsedItemList: AuditItems[] = [];
            try {
                const rawItemList = student.ITEM_LIST ? JSON.parse(student.ITEM_LIST) : [];
                parsedItemList = rawItemList.map((item: any) => ({
                    ...item,
                    AUDIT_SC: 'A',
                }));
            } catch (e) {
                console.warn("ITEM_LIST 파싱 오류:", e);
            }
            return { ...student, ITEM_LIST: parsedItemList };
        });

        setStudents(parsed);

        const allItems = parsed.flatMap((s: PostV1PromTargetStudentListFormItem) => s.ITEM_LIST || []) as AuditItems[];
        const uniqueMap = new Map<string, AuditItems>();
        allItems.forEach((item) => {
            if (!uniqueMap.has(item.AUDIT_ITEM)) {
                uniqueMap.set(item.AUDIT_ITEM, item);
            }
        });
    }, [location]);

    // useEffect: students 또는 selectedAuditItem 변경 시 matchedItemCount 계산
    useEffect(() => {
        if (!selectedAuditItem || students.length === 0) {
            setMatchedItemCount(0);
            return;
        }

        const count = students.reduce((acc, student) => {
            const itemList = Array.isArray(student.ITEM_LIST)
                ? student.ITEM_LIST
                : typeof student.ITEM_LIST === 'string'
                    ? (() => {
                        try {
                            return JSON.parse(student.ITEM_LIST);
                        } catch {
                            return [];
                        }
                    })()
                    : [];

            const match = itemList.some((item: AuditItems) => item.AUDIT_ITEM === selectedAuditItem);
            return match ? acc + 1 : acc;
        }, 0);

        setMatchedItemCount(count);
    }, [students, selectedAuditItem]);

    useEffect(() => {
        if (!students || students.length === 0) {
            setUniqueAuditItems([]);
            setSelectedAuditItem(null);
            return;
        }

        const allItems = students.flatMap((s) => s.ITEM_LIST || []) as AuditItems[];
        const uniqueMap = new Map<string, AuditItems>();

        allItems.forEach((item) => {
            if (!uniqueMap.has(item.AUDIT_ITEM)) {
                uniqueMap.set(item.AUDIT_ITEM, item);
            }
        });

        const uniqueList = Array.from(uniqueMap.values());
        setUniqueAuditItems(uniqueList);

        // 선택된 항목이 uniqueList에 없는 경우 첫 번째 항목으로 변경
        if (!uniqueList.some((item) => item.AUDIT_ITEM === selectedAuditItem)) {
            setSelectedAuditItem(uniqueList[0]?.AUDIT_ITEM ?? null);
        }
    }, [students]);

    const handleComplete = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'pm_deletion_popup promotion_examination_popup',
            modalSize: 'md',
            contents: <AuditCompleteModal students={students} />,
            type: ''
        })
    }

    const handleAllComplete = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'pm_deletion_popup promotion_examination_popup batch_pass_processing',
            modalSize: 'md',
            contents: <AuditAllCompleteModal students={students} />,
            type: ''
        })
    }

    const handleOut = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'pm_deletion_popup promotion_examination_popup',
            modalSize: 'md',
            contents: <AuditOutModal />,
            type: '',
        });
    }

    return <>
        {/* <AuditOutModal
            isOpen={showPrompt}
            onDoneClick={confirmNavigation}
            onClose={cancelNavigation}
        /> */}
        <div className="body-box">
            <div className={`promotion_examination ${mode === 'grid' ? 'promotion_exam_card_view' : 'promotion_examination_list_view'}`}>
                <div className="promotion_examination_header">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="promotion_examination_header_links">
                            <ul
                                style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    maxWidth: '1500px',
                                    gap: '4px',
                                }}
                            >
                                {uniqueAuditItems.map((item) => (
                                    <li key={item.AUDIT_ITEM}>
                                        <a
                                            className={`width_auto ${selectedAuditItem === item.AUDIT_ITEM ? 'active' : ''}`}
                                            onClick={() => setSelectedAuditItem(item.AUDIT_ITEM)}
                                            style={{ cursor: 'pointer' }}
                                            title={item.AUDIT_CN}
                                        >
                                            {item.AUDIT_ITEM}
                                            {/* <span className="tooltip_text">
                                                {item.AUDIT_CN}
                                                {item.AUDIT_CN.length > 2000 ? item.AUDIT_CN.slice(0, 2000) + '…' : item.AUDIT_CN}
                                            </span> */}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="promotion_examination_header_btn">
                            <button className="all_btn blue_btn height_46 width_92" onClick={handleComplete} disabled={students.length === 0}>{t('examCompleted')}</button>
                        </div>
                    </div>
                    <div className="list_top">
                        <div className="d-flex gap-10px">
                            <div role="group" className="btn-group list_type">
                                <button type="button" className={`btn btn-light type_grid ${mode === 'grid' && 'active'}`} onClick={() => setMode('grid')}></button>
                                <button type="button" className={`btn btn-light type_list ${mode === 'list' && 'active'}`} onClick={() => setMode('list')}></button>
                            </div>
                        </div>
                        {/* <div className="list_top_select_field">
                            <select className="form-select formSelectField width_124">
                                <option>정렬 선택</option>
                                <option>정렬 선택</option>
                            </select>
                        </div> */}
                    </div>
                </div>
                <div className="promotion_examination_body">
                    <div className="promotion_examination_body_inner">
                        <div className="promotion_examination_body_header">
                            <p>{t('numberOfExaminers')}<strong>{matchedItemCount}</strong><span>{t('peopleCount')}</span></p>
                            <div className="d-flex align-items-center">
                                <button className="all_btn height_38 width_144 p10 fs14 ml10" onClick={handleOut} disabled={students.length === 0}>{t('editExamCandidate')}</button>
                                <button className="all_btn height_38 width_108 p10 fs14 ml10" onClick={handleAllComplete} disabled={students.length === 0}>{t('bulkPassProcessing2')}</button>
                            </div>
                        </div>
                        <div className="promotion_examination_reviewer_list">
                            {mode === 'grid' ?
                                <Grid students={students} setStudents={setStudents} selectedAuditItem={selectedAuditItem} photoQueries={photoQueries} />
                                :
                                <List students={students} setStudents={setStudents} selectedAuditItem={selectedAuditItem} photoQueries={photoQueries} />
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default AdvancementAuditProgress;