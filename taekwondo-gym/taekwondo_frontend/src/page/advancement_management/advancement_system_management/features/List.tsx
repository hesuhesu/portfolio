import { useState } from "react";
import { gymInfo, jwtInfo, showToastAtom } from "../../../../common/state";
import { useAtomValue, useSetAtom } from "jotai";
import { PostV1PromSystemListApiForm, PostV1PromSystemListForm, PostV1PromSystemListFormItem } from "../../../../interface/stamp_advancement_management";
import { usePostV1PromSystemDelete } from "../../../../hooks/stamp_advancement_management/usePostV1PromSystemDelete";
import { useQueryClient } from "@tanstack/react-query";
import { useModal } from "../../../../common/hooks/useModal";
import DeleteLevelModal from "../mod/DeleteLevelModal";
import { useTranslation } from 'react-i18next';

const List = ({
    deleteMode,
    setDeleteMode,
    postV1PromSystemList,
    selectLevel,
    setSelectLevel,
    searchParams,
    setSearchParams
}: {
    deleteMode: boolean;
    setDeleteMode: (value: boolean) => void;
    postV1PromSystemList: PostV1PromSystemListForm;
    selectLevel: PostV1PromSystemListFormItem;
    setSelectLevel: any;
    searchParams: PostV1PromSystemListApiForm;
    setSearchParams: (data: PostV1PromSystemListApiForm) => void
}) => {

    const { t } = useTranslation();
    
    const qc = useQueryClient();
    const gym = useAtomValue(gymInfo);
    const showToast = useSetAtom(showToastAtom);
    const { handleModal } = useModal();
    const [checkedList, setCheckedList] = useState<PostV1PromSystemListFormItem[]>([]);
    const { mutate: postV1PromSystemDelete } = usePostV1PromSystemDelete();

    const handleChangeSearchParams = (str: string) => {
        setDeleteMode(false);
        setCheckedList([]);
        if (str === t('geub')) setSearchParams({ ...searchParams, search_dan_yn: 'N', search_poom_yn: 'N', search_geub_yn: 'Y' })
        else if (str === t('poom')) setSearchParams({ ...searchParams, search_dan_yn: 'N', search_poom_yn: 'Y', search_geub_yn: 'N' })
        else if (str === t('dan')) setSearchParams({ ...searchParams, search_dan_yn: 'Y', search_poom_yn: 'N', search_geub_yn: 'N' })
    }

    const handleDelete = (item: PostV1PromSystemListFormItem) => {
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'failed_trainee_reistration_popup pm_deletion_popup',
            contents: <DeleteLevelModal item={item} checkedList={checkedList} setCheckedList={setCheckedList} />,
            type: ''
        })
    }

    const handleBulkDelete = () => {
        if (checkedList.length === 0) {
            showToast({ string: t('selectItemToDelete'), type: 1 });
            return;
        }

        console.log(checkedList);
        handleModal({
            isOpen: true,
            noHeader: true,
            className: 'failed_trainee_reistration_popup pm_deletion_popup',
            contents: <DeleteLevelModal checkedList={checkedList} setCheckedList={setCheckedList} />,
            type: ''
        })
    };

    const handleDeleteModeOn = () => {
        setDeleteMode(true);
        setSelectLevel(null);
    }

    const groupedList = postV1PromSystemList?.bdg_tmp_list?.reduce((acc, item) => {
        const dan = item.DAN ?? 0;
        const poom = item.POOM ?? 0;

        let groupLabel = "";

        if (dan > 0) {
            groupLabel = dan + t('dan');
        } else if (poom > 0) {
            groupLabel = poom + t('poom');
        } else {
            groupLabel = t('geubCertificate');
        }

        if (!acc[groupLabel]) acc[groupLabel] = [];
        acc[groupLabel].push(item);

        return acc;
    }, {} as Record<string, typeof postV1PromSystemList.bdg_tmp_list>);

    return <>
        {postV1PromSystemList?.bdg_tmp_list?.length > 0 ? <div className="pm_body_right">
            <div className="pm_body_right_content">
                <div className="pm_right_header">
                    <div className="pm_right_header_left">
                        <div className="pm_header_btns">
                            <button className={`all_btn height_38 ${searchParams?.search_geub_yn === 'Y' && 'blue_btn'}`} onClick={() => handleChangeSearchParams(t('geub'))}> {t('geub')} </button>
                            <button className={`all_btn height_38 ml8 ${searchParams?.search_poom_yn === 'Y' && 'blue_btn'}`} onClick={() => handleChangeSearchParams(t('poom'))}> {t('poom')} </button>
                            <button className={`all_btn height_38 ml8 ${searchParams?.search_dan_yn === 'Y' && 'blue_btn'}`} onClick={() => handleChangeSearchParams(t('dan'))}> {t('dan')} </button>
                        </div>
                    </div>
                    <div className="pm_right_header_right">
                        {deleteMode === false ? <button className="all_btn width_104 height_38" onClick={handleDeleteModeOn}> {t('levelDel')} </button> : <div className="d-flex align-items-center">
                            <button className="all_btn width_80 height_38" onClick={() => setDeleteMode(false)}>
                                {t('delCancel')}
                            </button>
                            <button className="all_btn blue_btn width_80 height_38 ml6" onClick={handleBulkDelete}>
                                {t('selectDel')}
                            </button>
                        </div>}
                    </div>
                </div>
                <div className="pm_right_body pm_system_deletion_body overflow-custom">
                    {/* <h2>유급 전자 승급증</h2> */}
                    <div className="pm_paid_certificate_list">
                        {groupedList && Object.entries(groupedList).map(([groupName, items]) => (
                            <div key={groupName}>
                                <h2 style={{ marginTop: '15px', marginLeft: '5px' }}>{groupName}</h2>
                                <ul className="p-0">
                                    {items.map((item, index) => (
                                        <li key={index}>
                                            <div
                                                className="pm_pc_img_box"
                                                style={{
                                                    cursor: 'pointer',
                                                    border: selectLevel?.SYSTEM_SEQ === item.SYSTEM_SEQ ? 'solid 4px #2B73FB' : 'solid 4px transparent', // ← border 공간 항상 유지
                                                    backgroundColor: selectLevel?.SYSTEM_SEQ === item.SYSTEM_SEQ ? 'rgba(43, 115, 251, 0.1)' : undefined,
                                                    boxSizing: 'border-box', // ← 테두리 포함해서 크기 유지
                                                }}
                                                onClick={() => {
                                                    if (!deleteMode) setSelectLevel(item);
                                                }}
                                            >
                                                <div className="pm_pc_img">
                                                    <img
                                                        alt=""
                                                        className="level-image-custom"
                                                        style={{
                                                            mixBlendMode: 'multiply', // 또는 'screen', 'overlay' 등 실험 가능
                                                        }}
                                                        src={`${import.meta.env.VITE_API_URL}/api/v1/common/gym-bdg-tmp-view?gym_id=${gym?.gymId}&bdg_nm=${item.BDG_IMG}`}
                                                    />
                                                </div>
                                                {deleteMode && (
                                                    <div className="system_deletion_checked">
                                                        <div className="sd_check_box_main">
                                                            <label className="tick_custom_checkbox">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={checkedList.some((x) => x.SYSTEM_SEQ === item.SYSTEM_SEQ)}
                                                                    onChange={(e) => {
                                                                        if (e.target.checked) {
                                                                            setCheckedList((prev) => [...prev, item]);
                                                                        } else {
                                                                            setCheckedList((prev) =>
                                                                                prev.filter((x) => x.SYSTEM_SEQ !== item.SYSTEM_SEQ)
                                                                            );
                                                                        }
                                                                    }}
                                                                />
                                                                <span className="tick_checkmark"></span>
                                                            </label>
                                                        </div>
                                                        <div className="csd_cross_icon down-position">
                                                            <img
                                                                alt=""
                                                                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                                                                onClick={() => handleDelete(item)}
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div >
            :
            <div className="pm_body_right">
                <div className="pm_body_right_content pm_no_system">
                    <div className="pm_no_system_content">
                        <div className="pm_no_system_icon">
                            <img
                                alt=""
                                src={`${import.meta.env.VITE_URL_PATH}/assets/images/no_system_icon.png`}
                            />
                        </div>
                        <div className="pm_no_system_text">
                            <p>
                                {t('notLevelDataComment1')} <br />
                                {t('notLevelDataComment2')} <span>{t('notLevelDataComment3')}</span> {t('notLevelDataComment4')} <br />
                                {t('notLevelDataComment5')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        }
    </>
}

export default List;