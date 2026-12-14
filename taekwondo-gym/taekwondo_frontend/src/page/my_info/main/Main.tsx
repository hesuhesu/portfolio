import { usePostV1MySelect } from "../../../hooks/master_management/usePostV1MySelect";
import { useAtomValue } from "jotai";
import { jwtInfo } from "../../../common/state";
import Card from "./features/Card";

const Main = () => {
    const jwt = useAtomValue(jwtInfo);
    const email = localStorage.getItem('t-nectEmail');

    const { data: postV1MySelect } = usePostV1MySelect({ g_master_id: jwt?.sub ?? null, g_master_eml: email });

    return (
        <>
            <Card postV1MySelect={postV1MySelect} />
        </>
    )
}

export default Main;