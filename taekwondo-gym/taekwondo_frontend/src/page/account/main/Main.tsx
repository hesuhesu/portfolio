import { useAtomValue } from "jotai";
import { usePostV1GymAdmSelect } from "../../../hooks/account/usePostV1GymAdmSelect";
import List from "./features/List";
import { gymInfo, jwtInfo } from "../../../common/state";
import Header from "./features/Header";
import { useGetV1GymAdmPhotoView } from "../../../hooks/account/useGetV1GymAdmPhotoView";
import { useMemo } from "react";

const Main = () => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const { data: postV1GymAdmSelectAll } = usePostV1GymAdmSelect({
        g_master_id: jwt?.sub ?? "",
        gym_id: gym?.gymId ?? "",
    });
    // 사진 요청 (info 배열을 넘김)
    const rawPhotoQueries = useGetV1GymAdmPhotoView(postV1GymAdmSelectAll ?? []);

    // 사진 요청 결과에 gym_adm_id를 붙임
    const photoQueries = useMemo(() => {
        if (!postV1GymAdmSelectAll?.info) return [];
        const originalInfo = postV1GymAdmSelectAll?.info?.filter((s: any) => !!s.GYM_ADM_IMG); // 쿼리에 들어간 대상만
        return rawPhotoQueries.map((query, idx) => ({
            ...query,
            gym_adm_id: originalInfo[idx]?.GYM_ADM_ID ?? '',
        }));
    }, [rawPhotoQueries, postV1GymAdmSelectAll]);

    return (
        <div className="body-box">
            <div className="initial_stamp account_management_main">
                <Header data={postV1GymAdmSelectAll} />
                <List data={postV1GymAdmSelectAll} photoQueries={photoQueries} />
            </div>
        </div>
    )
}

export default Main;