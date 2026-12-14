import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Checkbox from './features/Checkbox';
import List from './features/List';
import { usePostV1PromItemList } from '../../../hooks/stamp_advancement_management/usePostV1PromItemList';
import { gymInfo, jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { usePostV1PromSystemList } from '../../../hooks/stamp_advancement_management/usePostV1PromSystemList';
import { PostV1PromSystemListFormItem } from '../../../interface/stamp_advancement_management';

const AuditStandardManagement = () => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const [selectedList, setSelectedList] = useState<PostV1PromSystemListFormItem[]>([]);
    const { data: postV1PromSystemList } = usePostV1PromSystemList({ gym_id: gym?.gymId ?? null, g_master_id: jwt?.sub ?? null, search_dan_yn: 'N', search_poom_yn: 'N', search_geub_yn: 'N' }); // 등록된 모든 체계 조회
    const { data: postV1PromItemList } = usePostV1PromItemList({ gym_id: gym?.gymId ?? null, g_master_id: jwt?.sub ?? null }); // 심사 항목들 조회

    useEffect(() => { // 확인용
        console.log(selectedList);
    }, [selectedList]);

    return (
        <div className="body-box">
            <div className="detailed_setting_main">
                <div className="detailed_setting_content">
                    <Checkbox selectedList={selectedList} setSelectedList={setSelectedList} postV1PromSystemList={postV1PromSystemList} postV1PromItemList={postV1PromItemList} />
                    <List selectedList={selectedList} postV1PromItemList={postV1PromItemList} />
                </div>
            </div>
        </div >
    )
}
export default AuditStandardManagement;