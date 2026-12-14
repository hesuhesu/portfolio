import { useEffect, useMemo, useRef, useState } from "react";
import AuditResultModifyModal from "../mod/AuditResultModifyModal";
import { useModal } from "../../../../common/hooks/useModal";
import { PostV1StudentResultSelectSaveForm, PostV1StudentResultSelectSaveFormInfo, PostV1StudentAuditNotPassedApiForm } from '../../../../interface/student_audit_management';
import dayjs from "dayjs";
import useGoToNavigation from "../../../../common/hooks/useGoToNavigation";
import DetailModal from '../mod/DetailModal';
import RegisterModal from "../mod/RegisterModal";
import { downloadPdfById } from "../../../../common/utils/downloadPdfById";
import { globalLoadingAtom, showToastAtom } from "../../../../common/state";
import { useSetAtom } from "jotai";
import CommonModal from "../../../../common/mod/CommonModal";
import { usePostV1StudentAuditNotPassed } from "../../../../hooks/student_advancement_management/usePostV1StudentAuditNotPassed";
import { usePostV1CommonSendSms } from "../../../../hooks/common/usePostV1CommonSendSms";
import { useTranslation } from 'react-i18next';

const List = ({ data }: { data: PostV1StudentResultSelectSaveForm | null; }) => {

    const { t } = useTranslation();

    const { handleModal } = useModal();
    const { goToNavigation } = useGoToNavigation();
    const showToast = useSetAtom(showToastAtom);
    const setGlobalLoading = useSetAtom(globalLoadingAtom);

    const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const certBoxRefs = useRef<Record<string, HTMLDivElement | null>>({});

    const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
    const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
    const [activeBoxId, setActiveBoxId] = useState<string | null>(null);
    const { mutate: postV1StudentAuditNotPassed } = usePostV1StudentAuditNotPassed();
    const { mutate: postV1CommonSendSms } = usePostV1CommonSendSms();

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;

            // 드롭다운
            if (
                openDropdownId &&
                dropdownRefs.current[openDropdownId] &&
                !dropdownRefs.current[openDropdownId]!.contains(target)
            ) {
                setOpenDropdownId(null);
            }

            // 승급증 박스
            if (
                activeBoxId &&
                certBoxRefs.current[activeBoxId] &&
                !certBoxRefs.current[activeBoxId]!.contains(target)
            ) {
                setActiveBoxId(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [openDropdownId, activeBoxId]);

    const getItemKey = (item: PostV1StudentResultSelectSaveFormInfo) =>
        item.AUDIT_RESULT_ID ?? item.STUDENT_ID ?? `${item.GYM_USER_SEQ}_${item.RESULT_YMD}`;

    const validItems = useMemo(() => {
        return data?.info?.filter((item) => item.RESULT_GBN === "Y" && !item.PDF_FILE) ?? [];
    }, [data]);

    const validKeys = useMemo(() => {
        return validItems.map(getItemKey);
    }, [validItems]);

    const isAllChecked = validKeys.length > 0 && validKeys.every((key) => selectedItems.has(key));

    useEffect(() => {
        setSelectedItems(new Set<string>());
    }, [data]);

    const toggleDropdown = (id: string) => {

        setOpenDropdownId((prev) => (prev === id ? null : id));
    };
    const toggleBox = (id: string) => {

        setActiveBoxId((prev) => (prev === id ? null : id));
    };

    const handleCheck = (item: PostV1StudentResultSelectSaveFormInfo) => {
        const key = getItemKey(item);
        setSelectedItems((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(key)) {
                newSet.delete(key);
            } else {
                newSet.add(key);
            }
            return newSet;
        });
    };
    const handleCheckAll = () => {
        const validItems = data?.info.filter((item) => item.RESULT_GBN === "Y" && !item.PDF_FILE) ?? [];
        const allKeys = validItems.map(getItemKey);
        const isAllChecked = allKeys.every((key) => selectedItems.has(key));

        const newSet = new Set(selectedItems);
        allKeys.forEach((key) => {
            if (isAllChecked) {
                newSet.delete(key);
            } else {
                newSet.add(key);
            }
        });
        setSelectedItems(newSet);
    };


    // 불합격 확정
    const handleFailConfirm = (item: PostV1StudentResultSelectSaveFormInfo) => { // 현재 적용되는 불합격 점수 그대로 반영
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'invite_confirmation_alert',
            modalSize: 'md',
            contents: <CommonModal
                title={t('markStudentAsFailed')}
                content={t('confirmFailStudent')}
                callback={() => {
                    setGlobalLoading(true);
                    postV1StudentAuditNotPassed({
                        g_master_id: item?.G_MASTER_ID ?? null,
                        gym_id: item?.GYM_ID,
                        gym_user_seq: item?.GYM_USER_SEQ,
                        student_id: item?.STUDENT_ID,
                        audit_result_id: item?.AUDIT_RESULT_ID,
                    }, {
                        onSuccess: (res) => {
                            if (Number(res?.data?.code) === 1000) {
                                showToast({
                                    string: `${item?.GYM_USER_NAME} ${t('studentMarkedAsFailed')}`,
                                    type: 0
                                });
                            }
                        }
                    })
                    setGlobalLoading(false);
                }} />,
            type: ''
        })
    }

    // 심사 결과 수정
    const handleResultModify = (item: PostV1StudentResultSelectSaveFormInfo) => {
        handleModal({
            isOpen: true,
            className: "pm_deletion_popup list_screen_failed_popup_main",
            noHeader: true,
            contents: <AuditResultModifyModal data={item} />,
            type: "",
        });
    };

    // 승급증 개별 발급
    const handleIssuePromotionCertification = (item: PostV1StudentResultSelectSaveFormInfo) => {
        if (!item) return;
        handleModal({
            isOpen: true,
            className: "pm_deletion_popup management_screen_popup management_screen_popup_batch_issue",
            noHeader: true,
            contents: <RegisterModal selectedItems={new Set([item])} />,
            type: ''
        });
    };

    // 승급증 일괄 발급
    const handleIssuePromotionCertificationAll = () => {
        console.log("selectedItems", selectedItems);
        if (selectedItems.size === 0) {
            showToast({
                string: t('selectForBulkCert'),
                type: 1
            })
            return;
        }
        const selectedItemObjects = data?.info.filter(
            (item) => selectedItems.has(getItemKey(item))
        );


        handleModal({
            isOpen: true,
            className: "pm_deletion_popup management_screen_popup management_screen_popup_batch_issue",
            noHeader: true,
            contents: <RegisterModal selectedItems={new Set(selectedItemObjects)} />,
            type: ''
        });
    }

    // 승급증 상세보기
    const handlePromotionCertificateDetail = (item: PostV1StudentResultSelectSaveFormInfo) => {
        handleModal({
            isOpen: true,
            className: "pm_deletion_popup management_screen_popup",
            noHeader: true,
            contents: <DetailModal data={item} />,
            type: ''
        });
    }

    // 증명서 보기 (다운로드)
    const handleCertificateDownload = (item: PostV1StudentResultSelectSaveFormInfo) => downloadPdfById(item, showToast); // downloadPdfById('2bc1d963-d8ec-4898-9693-07a379684d4d');

    // 수련생 관리하러 가기
    const handleStudentManagement = () => {
        // const newUrl = `${import.meta.env.VITE_URL_PATH}/student/search`;
        // window.open(newUrl, "_blank");
        goToNavigation('student/search', {}, false);
    };

    const handleSms = (item: PostV1StudentResultSelectSaveFormInfo) => {
        postV1CommonSendSms({
            sms_to: item.GYM_USER_MBL,
            sms_se: 'F',
            sms_msg: item.BDG_NM
        }, {
            onSuccess: (res) => {
                if (Number(res?.data?.code) === 1000) {
                    showToast({
                        string: `${item.GYM_USER_NAME} ${t('smsSentToTrainee')}`,
                        type: 0
                    });
                    return;
                }
                showToast({
                    string: t('smsSendFail'),
                    type: 1
                });
            },
            onError: (error) => {
                showToast({
                    string: t('smsSendFail'),
                    type: 1
                });
            }
        })
    }

    return (
        <div className="list_screen_table my_result_table_pd">
            <div className="d-flex justify-content-end">
                <button className="all_btn blue_btn width_168" onClick={handleIssuePromotionCertificationAll} disabled={selectedItems.size === 0}>
                    {t('bulkIssueCertificates')}
                </button>
            </div>
            <div className="table_list">
                {data?.info?.length ? (
                    <table className="table align-middle text-center">
                        <thead className="table-light table_head">
                            <tr className="thead_tr">
                                <th>
                                    <label className="tick_custom_checkbox">
                                        <input
                                            type="checkbox"
                                            disabled={validItems.length === 0}
                                            checked={isAllChecked}
                                            onChange={handleCheckAll}
                                        />
                                        <span className="tick_checkmark"></span>
                                    </label>
                                </th>
                                <th>{t('passStatus')}</th>
                                <th>{t('name')}</th>
                                <th>{t('level')}</th>
                                <th>{t('examDay')}</th>
                                <th>{t('certificateIssueDate')}</th>
                                <th>{t('certificateIssuanceStatus')}</th>
                                <th>{t('share')}</th>
                            </tr>
                        </thead>
                        <tbody className="table_body">
                            {data.info.map((item) => {
                                const id = item.STUDENT_ID ?? "";
                                const isChecked = !!selectedItems.has(getItemKey(item));
                                // const isBoxOpen = activeBoxId === id;

                                return (
                                    <tr className="tbody_tr">
                                        <td>
                                            {!item.PDF_FILE && item.RESULT_GBN === "Y" && (
                                                <label className="tick_custom_checkbox">
                                                    <input
                                                        type="checkbox"
                                                        checked={!!selectedItems.has(getItemKey(item))}
                                                        onChange={() => handleCheck(item)}
                                                    />
                                                    <span className="tick_checkmark"></span>
                                                </label>
                                            )}
                                        </td>
                                        <td>
                                            {item.RESULT_GBN === "A" ? (
                                                <div className="customSelectWrapper height_38 width_80 m-auto" ref={(el) => dropdownRefs.current[id] = el}>
                                                    <div className="selectedOption" onClick={() => toggleDropdown(id)}>
                                                        {t('select')}
                                                        <div className="select_icon">
                                                            <img
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_select.png`}
                                                                alt=""
                                                            />
                                                        </div>
                                                    </div>
                                                    {openDropdownId === id && (
                                                        <div className="formSelectField_options">
                                                            <ul>
                                                                <li>
                                                                    <div className="options_box">
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => {
                                                                                setOpenDropdownId(null);
                                                                                // TODO: 불합격 확정 처리
                                                                                handleFailConfirm(item);
                                                                            }}
                                                                        >
                                                                            {t('failConfirmed')}
                                                                        </div>
                                                                        <div
                                                                            className="options_box_li"
                                                                            onClick={() => {
                                                                                setOpenDropdownId(null);
                                                                                handleResultModify(item);
                                                                            }}
                                                                        >
                                                                            {t('editResult')}
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            ) : item.RESULT_GBN === "Y" ? (
                                                <div className="custom_confirm_button width_80 height_38 m-auto p10 fs14" style={{ backgroundColor: '#71a2ff', color: '#ffffff' }}>
                                                    {t('pass')}
                                                </div>
                                            ) : (
                                                <div className="custom_confirm_button_2 red_btn width_80 height_38 m-auto p10 fs14">{t('fail')}</div>
                                            )}
                                        </td>
                                        <td>{item.GYM_USER_NAME}</td>
                                        <td>
                                            {item.GYM_USER_DAN !== 0 && `${item.GYM_USER_DAN}${t('dan')} `}
                                            {item.GYM_USER_POOM !== 0 && `${item.GYM_USER_POOM}${t('poom')} `}
                                            {item.GYM_USER_GEUB}{t('geub')}
                                        </td>
                                        <td>{dayjs(item.RESULT_YMD).format("YYYY.MM.DD")}</td>
                                        <td>{item.PDF_FILE && item.RESULT_GBN === "Y" ? dayjs(item.RESULT_YMD).format("YYYY.MM.DD") : '-'}</td>
                                        <td className="position-relative">
                                            {item.PDF_FILE && item.RESULT_GBN === "Y" ?
                                                <>
                                                    <button
                                                        onClick={() => toggleBox(id)}
                                                        className="all_btn height_38 width_92 fs14 p10 m-auto"
                                                    >
                                                        {t('viewCertificate')}
                                                    </button>
                                                    {activeBoxId === id && (
                                                        <div className="view_cirtificate" ref={(el) => certBoxRefs.current[id] = el}>
                                                            <div className="view_cirtificate_inner">
                                                                <ul>
                                                                    <li>
                                                                        <div className="view_cirtificate_box pointer" onClick={() => handlePromotionCertificateDetail(item)}>
                                                                            <div className="view_cirtificate_img">
                                                                                <img
                                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/view_upgrade_icon.png`}
                                                                                    alt=""
                                                                                />
                                                                            </div>
                                                                            <h4>{t('viewCertificate')}</h4>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="view_cirtificate_box pointer" onClick={() => handleCertificateDownload(item)}>
                                                                            <div className="view_cirtificate_img">
                                                                                <img
                                                                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/pdf_download_icon.png`}
                                                                                    alt=""
                                                                                />
                                                                            </div>
                                                                            <h4>{t('viewDocument')}</h4>
                                                                        </div>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    )}
                                                </>
                                                : item.RESULT_GBN === "Y" ? (
                                                    <button className="all_btn light_blue_btn height_38 width_92 fs14 p10 m-auto" onClick={() => handleIssuePromotionCertification(item)}>
                                                        {t('issueCertificate')}
                                                    </button>
                                                ) : (
                                                    <span className="color_red">{t('cannotIssue')}</span>
                                                )}
                                        </td>
                                        <td>
                                            {item.PDF_FILE && item.RESULT_GBN === "Y" ? (
                                                <div className="flex align-items-center justify-content-center">
                                                    <button className="list_circle_img me-2">
                                                        <img
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_yellow.png`}
                                                            alt=""
                                                        />
                                                    </button>
                                                    <button className="list_circle_img" onClick={() => handleSms(item)}>
                                                        <img
                                                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_tbl_green.png`}
                                                            alt=""
                                                        />
                                                    </button>
                                                </div>
                                            ) : (
                                                "-"
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                ) : (
                    <div className="managing_results_detail">
                        <div className="managing_results_detail_inner">
                            <div className="managing_results_detail_img">
                                <img
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/icon_action_taekwndo.png`}
                                    alt=""
                                />
                            </div>
                            <h4>{t('noPromotionCandidates')}</h4>
                            <button
                                className="all_btn blue_btn width_168 height_46 m-auto"
                                onClick={handleStudentManagement}
                            >
                                {t('goToStdManage')}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default List;