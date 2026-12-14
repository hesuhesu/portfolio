import { useAtomValue, useSetAtom } from "jotai";
import { useModal } from "../../../../common/hooks/useModal";
import { globalLoadingAtom, gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import ScoreStandardSetupModal from "../mod/ScoreStandardSetupModal";
import { usePostV1PromItemCreate } from "../../../../hooks/stamp_advancement_management/usePostV1PromItemCreate";
import { usePostV1PromItemDelete } from "../../../../hooks/stamp_advancement_management/usePostV1PromItemDelete";
import { usePostV1PromItemUpdate } from "../../../../hooks/stamp_advancement_management/usePostV1PromItemUpdate";
import { PostV1PromItemListForm, PostV1PromSystemListFormItem } from "../../../../interface/stamp_advancement_management";
import { usePostV1PromItemWholeUpdate } from "../../../../hooks/stamp_advancement_management/usePostV1PromItemWholeUpdate";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import CommonModal from "../../../../common/mod/CommonModal";
import { useTranslation } from 'react-i18next';

interface AuditItem {
    AUDIT_ITEM_SEQ: number;
    AUDIT_ITEM: string;
    AUDIT_CN: string;
    AUDIT_STEP: string;
}
interface HighLevelForm {
    GEUB: number | null;
    POOM: number;
    DAN: number;
}

const List = ({ selectedList, postV1PromItemList }: { selectedList: PostV1PromSystemListFormItem[]; postV1PromItemList: PostV1PromItemListForm }) => {

    const { t } = useTranslation();
    
    const qc = useQueryClient();
    const setGlobalLoading = useSetAtom(globalLoadingAtom);
    // setGlobalLoading(true)
    const { handleModal } = useModal();
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const [auditList, setAuditList] = useState<AuditItem[]>([]); // 심사 리스트 (최대 높은 품계로 기준)
    const [auditWrite, setAuditWrite] = useState<{ AUDIT_ITEM: string, AUDIT_CN: string }>({ AUDIT_ITEM: '', AUDIT_CN: '' });
    const [highLevel, setHighLevel] = useState<HighLevelForm>({ GEUB: null, POOM: 0, DAN: 0 });

    const [selectedAuditSeq, setSelectedAuditSeq] = useState<number | null>(null); // 선택된 행
    const [editValue, setEditValue] = useState<{ AUDIT_ITEM: string; AUDIT_CN: string }>({ AUDIT_ITEM: '', AUDIT_CN: '' });
    const [isEditing, setIsEditing] = useState(false); // 현재 수정 중인지 여부

    const { mutate: postV1PromItemCreate } = usePostV1PromItemCreate();
    const { mutate: postV1PromItemDelete } = usePostV1PromItemDelete();
    const { mutate: postV1PromItemUpdate } = usePostV1PromItemUpdate();
    const { mutate: postV1PromItemWholeUpdate } = usePostV1PromItemWholeUpdate();

    useEffect(() => {
        setHighLevel({ GEUB: null, POOM: 0, DAN: 0 }); // 매번 초기화
        setAuditList([]);
        setAuditWrite({ AUDIT_ITEM: '', AUDIT_CN: '' });
        setSelectedAuditSeq(null);
        setEditValue({ AUDIT_ITEM: '', AUDIT_CN: '' });
        setIsEditing(false);

        if (!selectedList || selectedList.length === 0) {
            return;
        }

        const sorted = [...selectedList].sort((a, b) => {
            // DAN 우선 비교
            if (a.DAN !== 0 || b.DAN !== 0) {
                if (a.DAN !== b.DAN) return b.DAN - a.DAN; // DAN 높은 순
                return a.GEUB - b.GEUB; // 동일한 DAN이면 GEUB 낮은 순
            }

            // POOM 비교
            if (a.POOM !== 0 || b.POOM !== 0) {
                if (a.POOM !== b.POOM) return b.POOM - a.POOM; // POOM 높은 순
                return a.GEUB - b.GEUB; // 동일한 POOM이면 GEUB 낮은 순
            }

            // 마지막: DAN, POOM이 모두 0인 경우 GEUB 낮은 순
            return a.GEUB - b.GEUB;
        });

        const highest = sorted[0]; // 가장 높은 항목
        const targetSystemSeq = highest.SYSTEM_SEQ;

        const matchedItem = postV1PromItemList?.item_list?.find(item => item.SYSTEM_SEQ === targetSystemSeq);

        // console.log("🏅 가장 높은 항목 (SYSTEM_SEQ 기준):", targetSystemSeq);
        // console.log("📦 해당 SYSTEM_SEQ에 대응하는 item_list 항목:", matchedItem);
        setHighLevel({ GEUB: matchedItem?.GEUB ?? null, POOM: Number(matchedItem?.POOM), DAN: Number(matchedItem?.DAN) });

        if (matchedItem && typeof matchedItem.ITEM_LIST === 'string') {
            try {
                const parsedList = JSON.parse(matchedItem.ITEM_LIST);
                if (Array.isArray(parsedList)) {
                    setAuditList(parsedList);
                    console.log("✅ auditList 상태로 파싱 성공:", parsedList);
                } else console.warn("❌ ITEM_LIST는 배열이 아님:", parsedList);
            } catch (err) {
                console.error("❌ JSON 파싱 오류:", err);
            }
        } else console.warn("❌ ITEM_LIST가 문자열이 아닙니다 또는 존재하지 않음");
    }, [selectedList, postV1PromItemList]);

    const handleScoreSetup = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'change_passward_popup detalied_setting_popup',
            contents: <ScoreStandardSetupModal gym_id={String(gym?.gymId)} g_master_id={String(jwt?.sub)} />,
            type: '',
        })
    }

    const handleSelectRow = (item: AuditItem) => {
        // 수정 중인 상태에서는 현재 row 클릭 시 무시
        if (isEditing && selectedAuditSeq === item.AUDIT_ITEM_SEQ) return;

        // 새로운 항목 선택 또는 수정 중이 아닐 때만 변경 허용
        setSelectedAuditSeq(item.AUDIT_ITEM_SEQ);
        setEditValue({ AUDIT_ITEM: item.AUDIT_ITEM, AUDIT_CN: item.AUDIT_CN });
        setIsEditing(false); // 새로운 row 선택 시 수정 모드 해제
    };

    const handleEditCancel = () => {
        setSelectedAuditSeq(null);
        setEditValue({ AUDIT_ITEM: '', AUDIT_CN: '' });
        setIsEditing(false);
    }

    const handleSaveAuditItem = () => { // 사실상 쓸모 없음 -> 선택하지 않을 때만 트리거 추가
        if (selectedList?.length === 0) {
            showToast({ string: t('noRankSelected'), type: 1 });
            return;
        }
    }

    const handleDeleteAuditItem = (item: AuditItem) => {
        const remainingItems = auditList.filter(i => i.AUDIT_ITEM_SEQ !== item.AUDIT_ITEM_SEQ);

        if (selectedList?.length === 1) { // 단일 심사항목 삭제
            handleModal({
                isOpen: true,
                noHeader: true,
                className: 'invite_confirmation_alert',
                modalSize: 'md',
                contents: <CommonModal title= {t('deleteExamItem')} content= {t('confirmDeleteExamItem')} callback={() => {
                    postV1PromItemDelete({
                        gym_id: gym?.gymId ?? null,
                        g_master_id: jwt?.sub ?? null,
                        system_seq: selectedList[0]?.SYSTEM_SEQ,
                        audit_item_seq: item.AUDIT_ITEM_SEQ
                    });
                }}
                />,
                type: ''
            })
        }
        else { // 일괄 심사항목 삭제
            handleModal({
                isOpen: true,
                noHeader: true,
                className: 'invite_confirmation_alert',
                modalSize: 'md',
                contents: <CommonModal title= {t('deleteExamItem')} content= {t('confirmDeleteExamItem')} callback={() => {
                    const transformedItems = remainingItems.map(i => ({
                        audit_item: i.AUDIT_ITEM,
                        audit_cn: i.AUDIT_CN,
                    }));

                    setGlobalLoading(true);
                    postV1PromItemWholeUpdate({
                        gym_id: gym?.gymId ?? null,
                        g_master_id: jwt?.sub ?? null,
                        system_seq_list: selectedList?.map((item) => item.SYSTEM_SEQ),
                        audit_items: transformedItems
                    }, {
                        onSuccess: (res) => {
                            if (Number(res?.data?.code) === 1000) setAuditWrite({ AUDIT_ITEM: '', AUDIT_CN: '' });
                        },
                        onSettled: () => {
                            setGlobalLoading(false); // 성공/실패 여부와 상관없이 스피너 종료
                        }
                    });
                }}
                />,
                type: ''
            })
        }
    }

    const handleUpdateAuditItem = () => {
        if (selectedList?.length === 0) {
            showToast({ string: t('noRankSelected'), type: 1 });
            return;
        }
        else if (selectedList?.length === 1) {
            postV1PromItemUpdate({ // 수정 필요
                gym_id: gym?.gymId ?? null,
                g_master_id: jwt?.sub ?? null,
                system_seq: selectedList[0]?.SYSTEM_SEQ,
                audit_item_seq: selectedAuditSeq,
                audit_item: editValue.AUDIT_ITEM,
                audit_cn: editValue.AUDIT_CN
            }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        setEditValue({ AUDIT_ITEM: '', AUDIT_CN: '' });
                        setSelectedAuditSeq(null);
                        setIsEditing(false);
                    }
                }
            });
        }
        else {
            const isDuplicate = auditList.some(
                item =>
                    item.AUDIT_ITEM_SEQ !== selectedAuditSeq && // 자기 자신은 제외
                    item.AUDIT_ITEM.trim() === editValue.AUDIT_ITEM?.trim()
            );

            if (isDuplicate) {
                showToast({ string: t('examItemAlreadyExists'), type: 1 });
                return;
            }

            const updated = auditList.map((item) =>
                item.AUDIT_ITEM_SEQ === selectedAuditSeq
                    ? { audit_item: editValue.AUDIT_ITEM, audit_cn: editValue.AUDIT_CN }
                    : { audit_item: item.AUDIT_ITEM, audit_cn: item.AUDIT_CN }
            );
            setGlobalLoading(true);
            postV1PromItemWholeUpdate({
                gym_id: gym?.gymId ?? null,
                g_master_id: jwt?.sub ?? null,
                system_seq_list: selectedList?.map((item) => item.SYSTEM_SEQ),
                audit_items: updated
            }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) {
                        setEditValue({ AUDIT_ITEM: '', AUDIT_CN: '' });
                        setSelectedAuditSeq(null);
                        setIsEditing(false);
                    }
                },
                onSettled: () => {
                    setGlobalLoading(false); // 성공/실패 여부와 상관없이 스피너 종료
                }
            });
        }
    }

    const handleRegisterAuditItem = () => {
        if (selectedList?.length === 0) {
            showToast({ string: t('noRankSelected'), type: 1 });
            return;
        };
        if (auditWrite?.AUDIT_CN?.trim() === '' || auditWrite?.AUDIT_ITEM?.trim() === '') {
            showToast({ string: t('enterExamItemAndContent'), type: 1 });
            return;
        };

        const isDuplicate = auditList.some(item => item.AUDIT_ITEM.trim() === auditWrite?.AUDIT_ITEM?.trim());
        if (isDuplicate) {
            showToast({ string: t('examItemAlreadyExists'), type: 1 });
            return;
        }

        if (selectedList?.length === 1) { // 단일 심사항목 추가
            postV1PromItemCreate({
                gym_id: gym?.gymId ?? null,
                g_master_id: jwt?.sub ?? null,
                system_seq: selectedList[0]?.SYSTEM_SEQ,
                audit_cn: auditWrite?.AUDIT_CN,
                audit_item: auditWrite?.AUDIT_ITEM
            }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) setAuditWrite({ AUDIT_ITEM: '', AUDIT_CN: '' });
                }
            });
        }
        else { // 일괄 심사항목 추가
            const transformedItems = auditList.map(item => ({
                audit_item: item.AUDIT_ITEM,
                audit_cn: item.AUDIT_CN,
            }));

            // 입력창의 마지막 항목도 추가
            if (auditWrite?.AUDIT_ITEM && auditWrite?.AUDIT_CN) {
                transformedItems.push({
                    audit_item: auditWrite.AUDIT_ITEM,
                    audit_cn: auditWrite.AUDIT_CN,
                });
            }
            setGlobalLoading(true);
            postV1PromItemWholeUpdate({
                gym_id: gym?.gymId ?? null,
                g_master_id: jwt?.sub ?? null,
                system_seq_list: selectedList?.map((item) => item.SYSTEM_SEQ),
                audit_items: transformedItems
            }, {
                onSuccess: (res) => {
                    if (Number(res?.data?.code) === 1000) setAuditWrite({ AUDIT_ITEM: '', AUDIT_CN: '' });
                },
                onSettled: () => {
                    setGlobalLoading(false); // 성공/실패 여부와 상관없이 스피너 종료
                }
            });
        }
    }

    return <>
        <div className="detailed_setting_right">
            <div className="detailed_setting_right_header">
                <h2>
                    {t('auditStandardLabel')}
                    {highLevel?.GEUB !== null &&
                        <>
                            (
                            {highLevel?.DAN !== 0 && `${highLevel?.DAN}${t('dan')} `}
                            {highLevel?.POOM !== 0 && `${highLevel?.POOM}${t('poom')} `}
                            {`${highLevel?.GEUB}${t('geub')}`}
                            {selectedList?.length === 1 ? t('singleSelect') : t('bulkSelect')}
                            )
                        </>
                    }
                </h2>

                <div className="d-flex align-items-end">
                    <button className="all_btn fs14 p10 height_38 width_108" onClick={handleScoreSetup}>{t('setScoreCriteria')}</button>
                    {/* <button className="all_btn blue_btn width_92 ml10" onClick={handleSaveAuditItem}>저장하기</button> */}
                </div>
            </div>
            <div className="detailed_setting_table">
                <table className="table align-middle text-center">
                    <thead className='table-light table_head'>
                        <tr className='thead_tr'>
                            <th>{t('examItem')}</th>
                            <th>{t('examContent')}</th>
                            <th>{t('selectToDelete')}</th>
                        </tr>
                    </thead>
                    <tbody className='table_body'>
                        {auditList?.length > 0 && auditList.map((item) => {
                            const isSelected = selectedAuditSeq === item.AUDIT_ITEM_SEQ;

                            return (
                                <tr
                                    className={isSelected ? 'modifying_item' : undefined}
                                    key={item.AUDIT_ITEM_SEQ}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSelectRow(item)}
                                >
                                    {isSelected && isEditing ? (
                                        <>
                                            <td>
                                                <input
                                                    className='form-control px-5px'
                                                    value={editValue.AUDIT_ITEM}
                                                    onChange={(e) => setEditValue({ ...editValue, AUDIT_ITEM: e.target.value })}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className='form-control px-5px'
                                                    value={editValue.AUDIT_CN}
                                                    onChange={(e) => setEditValue({ ...editValue, AUDIT_CN: e.target.value })}
                                                />
                                            </td>
                                            <td style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <button className="all_btn small_btn fs14 width_60 p10" onClick={handleUpdateAuditItem}>{t('confirmButt')}</button>
                                                <button className="all_btn small_btn fs14 width_60 p10 ml5" onClick={handleEditCancel}>{t('cancelButt')}</button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{item.AUDIT_ITEM}</td>
                                            <td>{item.AUDIT_CN}</td>
                                            <td>
                                                {isSelected ? (
                                                    <button
                                                        className="all_btn blue_btn fs14 width_80 p10"
                                                        onClick={(e) => {
                                                            e.stopPropagation(); // 👈 클릭 전파 방지 (중요!)
                                                            setIsEditing(true);
                                                        }}
                                                    >
                                                        {t('updateButt')}
                                                    </button>
                                                ) : (
                                                    <button
                                                        className="all_btn small_btn fs14 width_80 p10"
                                                        onClick={(e) => {
                                                            e.stopPropagation(); // 부모 tr 클릭 방지
                                                            handleDeleteAuditItem(item);
                                                        }}
                                                    >
                                                        {t('delButt2')}
                                                    </button>
                                                )}
                                            </td>
                                        </>
                                    )}
                                </tr>
                            );
                        })}
                        {/* <tr>
                            <td>품세</td>
                            <td className="text-left">자세의 정확성, 동작의 정확성, 동작기술의 정확성, 동작의 연결 및 조화, 힘의 강유(剛柔), 속도
                                의 완급(緩急), 동작의 흐름, 자세의 안정성, 방어 및 공격동작의 안정성, 동작 간 안정성</td>
                            <td>
                                <button className="all_btn small_btn fs14 width_80 p10">삭제 하기</button>
                            </td>
                        </tr> */}
                        <tr className="table_footer">
                            <td><input className="form-control px-5px" placeholder= {t('enterItemName')} value={auditWrite.AUDIT_ITEM} onChange={(e) => setAuditWrite({ ...auditWrite, AUDIT_ITEM: e.target.value })} /></td>
                            <td><input className="form-control px-5px" placeholder= {t('enterExamContent')} value={auditWrite.AUDIT_CN} onChange={(e) => setAuditWrite({ ...auditWrite, AUDIT_CN: e.target.value })} /></td>
                            <td>
                                <button className="all_btn light_blue_btn height_38 fs14 width_129 p10" onClick={handleRegisterAuditItem}> {t('registerExamItem')} </button>
                            </td>
                        </tr>
                    </tbody>
                    {/* <tfoot className="table_footer">
                                            <tr> 
                                                <td>항목 명 입력</td>
                                                <td>심사 내용 입력</td> 
                                                <td>
                                                    <button className="all_btn light_blue_btn height_38 fs14 width_129 p10">심사항목 등록하기</button>
                                                </td>
                                            </tr>
                                        </tfoot>  */}
                </table>
            </div>
        </div></>
}

export default List;