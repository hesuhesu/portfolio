import { useAtomValue } from "jotai";
import { gymInfo, jwtInfo } from "../../../common/state";
import Card from "./features/Card";
import { usePostV1GymAdmSelect } from "../../../hooks/account/usePostV1GymAdmSelect";

const Admin = () => {
    const jwt = useAtomValue(jwtInfo);
    const gym = useAtomValue(gymInfo);
    const gym_adm_id = localStorage.getItem('t-nectAdm');

    const { data: postV1MyAdmSelect } = usePostV1GymAdmSelect({
        g_master_id: jwt?.sub ?? "",
        gym_adm_id: gym_adm_id ?? "",
        gym_id: gym?.gymId ?? ""
    });

    return (
        <>
            <Card postV1MyAdmSelect={postV1MyAdmSelect} />
        </>
    )
}

export default Admin;