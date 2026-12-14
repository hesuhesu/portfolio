import { useEffect, useState } from "react";
import AddLevel from "./features/AddLevel";
import { usePostV1PromSystemList } from "../../../hooks/stamp_advancement_management/usePostV1PromSystemList";
import List from "./features/List";
import { defaultdefaultPostV1PromSystemListApiForm, PostV1PromSystemListApiForm } from "../../../interface/stamp_advancement_management";
import { gymInfo, jwtInfo } from "../../../common/state";
import { useAtomValue } from "jotai";
import ModifyLevel from "./features/ModifyLevel";
import { useTranslation } from 'react-i18next';

const AdvancementSystemManagement = () => {

    const { t } = useTranslation();

    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const [deleteMode, setDeleteMode] = useState<boolean>(false);
    const [selectLevel, setSelectLevel] = useState<any | null>(null);
    const [searchParams, setSearchParams] = useState<PostV1PromSystemListApiForm>(defaultdefaultPostV1PromSystemListApiForm);
    const { data: postV1PromSystemList } = usePostV1PromSystemList(searchParams);

    useEffect(() => {
        if (!jwt || !gym) return;
        setSearchParams({ ...searchParams, g_master_id: jwt?.sub ?? null, gym_id: gym?.gymId ?? null });
    }, [jwt, gym])

    return <>
        <div className="body-box">
            <div className="promotion_management">
                <div className="promotion_management_body">
                    <div className="promotion_management_heading">
                        <h2> {t('levelManage')} </h2>
                    </div>
                    <div className="promotion_management_body_content">
                        {!selectLevel ? <AddLevel deleteMode={deleteMode} /> : <ModifyLevel selectLevel={selectLevel} onClose={() => setSelectLevel(null)} />}
                        <List deleteMode={deleteMode} setDeleteMode={setDeleteMode} postV1PromSystemList={postV1PromSystemList} selectLevel={selectLevel} setSelectLevel={setSelectLevel} searchParams={searchParams} setSearchParams={setSearchParams} />
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default AdvancementSystemManagement;